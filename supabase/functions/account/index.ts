// Creates accounts and lets the office reset a password. People log in with their mobile number.
// Deploy with "verify JWT" switched off: sign-up happens before anyone has logged in. The reset action checks the caller itself.
import { createClient } from "npm:@supabase/supabase-js@2";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const out = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
const mail = (phone: string) => `${phone}@phone.hirekerala.in`;

async function tooMany(key: string, max: number) {
  const since = new Date(Date.now() - 3600e3).toISOString();
  const { count, error } = await db.from("tries").select("id", { count: "exact", head: true }).eq("key", key).gte("created_at", since);
  if (error) throw error;
  if ((count ?? 0) >= max) return true;
  await db.from("tries").insert({ key });
  return false;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const b = await req.json();
    const phone = String(b.phone ?? ""), password = String(b.password ?? "");
    if (!/^[6-9]\d{9}$/.test(phone) || password.length < 8 || password.length > 72) return out({ message: "check_form" }, 400);

    if (b.action === "signup") {
      const name = String(b.name ?? "").trim(), role = b.role;
      if (name.length < 2 || name.length > 80 || !["worker", "employer"].includes(role)) return out({ message: "check_form" }, 400);
      if (await tooMany("ip:" + (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim(), 10)) return out({ message: "too_many" }, 429);
      const { data, error } = await db.auth.admin.createUser({ email: mail(phone), password, email_confirm: true });
      if (error) return out({ message: error.code === "email_exists" ? "phone_used" : "try_again" }, 400);
      const { error: e2 } = await db.from("people").insert({ id: data.user.id, role, name, phone });
      if (e2) { await db.auth.admin.deleteUser(data.user.id); return out({ message: "try_again" }, 400); }
      return out({ ok: true });
    }

    if (b.action === "reset") {
      const token = (req.headers.get("authorization") ?? "").replace(/^Bearer /i, "");
      const { data: u } = await db.auth.getUser(token);
      const { data: me } = u?.user ? await db.from("people").select("role,blocked").eq("id", u.user.id).single() : { data: null };
      if (me?.role !== "staff" || me.blocked) return out({ message: "not_allowed" }, 403);
      const { data: p } = await db.from("people").select("id,role").eq("phone", phone).single();
      if (!p || p.role === "staff") return out({ message: "not_found" }, 404);
      const { error } = await db.auth.admin.updateUserById(p.id, { password });
      return error ? out({ message: "try_again" }, 400) : out({ ok: true });
    }
    return out({ message: "check_form" }, 400);
  } catch (e) { console.error(e); return out({ message: "try_again" }, 500); }
});
