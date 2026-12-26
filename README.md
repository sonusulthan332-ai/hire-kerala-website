# Hire Kerala website

A plain website (no build step) with a Supabase database behind it. With `config.js` empty it runs as a preview with sample people.

## Put it live

1. **Database.** Make a new Supabase project (region: Mumbai). Open SQL editor, paste all of `supabase/schema.sql`, run it once.
2. **Accounts.** In Edge Functions, create a function named `account`, paste `supabase/functions/account/index.ts`, switch **off** "Verify JWT", deploy.
3. **Close the side door.** In Authentication > Sign In / Providers, turn **off** "Allow new users to sign up". People then join only through the `account` function.
4. **Connect.** In `config.js`, paste the project URL and the publishable key. The publishable key is meant to be public. Never put the secret (service role) key in these files.
5. **Upload.** Put this folder, without `supabase/` and `README.md`, on Vercel or any web host, then point the domain at it.
6. **First office login.** Sign up on the site as an employer with the office number, then run this in the SQL editor:
   `update public.people set role = 'staff' where phone = '9XXXXXXXXX';`

## Still to add

- **Razorpay:** wages are recorded today as UPI, bank or cash. Connect where `pay_worker` is called in `app.js`; confirm payments on the server, never in the browser.
- **DigiLocker:** the office marks "Aadhaar seen" by hand today. After approval, a server function can call the same `set_aadhaar` rule.
- **SMS code at sign-up:** a mobile number is not proved to belong to the person yet. Needs a paid SMS provider with DLT registration.
- Terms and privacy pages are drafts. Have a lawyer check them.

## Tested rules

- Tables are locked. The browser can only call the listed functions, and each checks who is asking.
- Workers can be chosen only after both checks are approved. Phone numbers show only after both sides say yes.
- A worker can't be on two jobs on the same day. A day that is paid can't be changed.

## This copy

Runs as a preview with sample people. `index.html` has a `noindex` line so Google doesn't list it beside the real site; remove that line when this becomes the real site.
