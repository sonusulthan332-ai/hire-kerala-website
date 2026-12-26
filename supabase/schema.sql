-- Hire Kerala database. Run once on an empty Supabase project (SQL editor, paste, run).
-- Every table is locked: the browser can only call the functions below, and each function checks who is asking.

create table public.people(
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check(role in('worker','employer','staff')),
  name text not null check(char_length(name) between 2 and 80),
  phone text not null unique check(phone ~ '^[6-9][0-9]{9}$'),
  org text not null default '', district int not null default 6 check(district between 0 and 13), place text not null default '',
  trades int[] not null default '{}', years int not null default 0 check(years between 0 and 60),
  wage int not null default 0 check(wage between 0 and 10000), about text not null default '', free boolean not null default true, upi text not null default '',
  police text not null default 'none' check(police in('none','sent','ok','no')), police_file text not null default '', police_note text not null default '',
  aadhaar boolean not null default false, blocked boolean not null default false, created_at timestamptz not null default now());

create table public.jobs(
  id bigint generated always as identity primary key, owner uuid not null references public.people(id) on delete cascade,
  trade int not null check(trade between 0 and 8), need int not null check(need between 1 and 200),
  district int not null check(district between 0 and 13), place text not null check(char_length(place) between 2 and 120),
  starts date not null, days int not null check(days between 1 and 180), at text not null check(at ~ '^[0-2][0-9]:[0-5][0-9]$'),
  wage int not null check(wage between 300 and 10000), note text not null default '',
  status text not null default 'open' check(status in('open','full','closed')), created_at timestamptz not null default now());
create index on public.jobs(owner); create index on public.jobs(status, trade);

create table public.offers(
  id bigint generated always as identity primary key, job bigint not null references public.jobs(id) on delete cascade,
  worker uuid not null references public.people(id) on delete cascade, src text not null check(src in('employer','worker')),
  status text not null default 'waiting' check(status in('waiting','yes','no')), stars int check(stars between 1 and 5),
  created_at timestamptz not null default now(), unique(job, worker));
create index on public.offers(worker);

create table public.pays(
  id bigint generated always as identity primary key, job bigint not null references public.jobs(id) on delete restrict,
  worker uuid not null references public.people(id) on delete restrict, amount int not null, days int not null,
  how text not null check(how in('upi','bank','cash')), ref text not null default '', got boolean not null default false, created_at timestamptz not null default now());
create index on public.pays(job); create index on public.pays(worker);

create table public.days(
  job bigint not null references public.jobs(id) on delete cascade, worker uuid not null references public.people(id) on delete cascade,
  day date not null, present boolean not null, at timestamptz not null default now(), src text not null check(src in('employer','worker')),
  pay bigint references public.pays(id), primary key(job, worker, day));
create index on public.days(worker); create index on public.days(pay);

create table public.notes(
  id bigint generated always as identity primary key, who uuid not null references public.people(id) on delete cascade,
  kind text not null, job bigint references public.jobs(id) on delete cascade, name text not null default '', seen boolean not null default false, created_at timestamptz not null default now());
create index on public.notes(who); create index on public.notes(job);

create table public.enquiries(
  id bigint generated always as identity primary key, name text not null check(char_length(name) between 2 and 80),
  phone text not null check(phone ~ '^[6-9][0-9]{9}$'), msg text not null check(char_length(msg) between 3 and 1000), done boolean not null default false, created_at timestamptz not null default now());

create table public.classes(
  id bigint generated always as identity primary key, title text not null check(char_length(title) between 3 and 120), place text not null, day date not null, seats int not null check(seats between 1 and 1000));
create table public.joins(class bigint not null references public.classes(id) on delete cascade, worker uuid not null references public.people(id) on delete cascade, primary key(class, worker));
create index on public.joins(worker);
create table public.tries(id bigint generated always as identity primary key, key text not null, created_at timestamptz not null default now());
create index on public.tries(key, created_at);

alter table public.people enable row level security; alter table public.jobs enable row level security; alter table public.offers enable row level security;
alter table public.pays enable row level security; alter table public.days enable row level security; alter table public.notes enable row level security;
alter table public.enquiries enable row level security; alter table public.classes enable row level security; alter table public.joins enable row level security; alter table public.tries enable row level security;
revoke all on all tables in schema public from anon, authenticated;

-- ---------- helpers (not callable from the browser) ----------
create schema if not exists hk;
revoke all on schema hk from public;

create function hk.today() returns date language sql stable set search_path='' as $$ select (now() at time zone 'Asia/Kolkata')::date $$;

create function hk.me(want text) returns public.people language plpgsql stable security definer set search_path='' as $$
declare p public.people; begin
  select * into p from public.people where id = auth.uid();
  if p.id is null then raise exception 'login'; end if;
  if p.blocked then raise exception 'blocked'; end if;
  if want <> 'any' and p.role <> want then raise exception 'not_allowed'; end if;
  return p; end $$;

create function hk.note(p_who uuid, p_kind text, p_job bigint, p_name text) returns void language sql security definer set search_path='' as $$
  insert into public.notes(who, kind, job, name) values(p_who, p_kind, p_job, p_name) $$;

create function hk.person(p public.people, near boolean, office boolean) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('id',p.id,'role',p.role,'name',p.name,'org',p.org,'district',p.district,'place',p.place,'trades',to_jsonb(p.trades),'years',p.years,'wage',p.wage,'about',p.about,'free',p.free,
    'police',p.police,'aadhaar',p.aadhaar,'stars',(select round(avg(o.stars),1) from public.offers o where o.worker=p.id),'jobs',(select count(*) from public.offers o where o.worker=p.id and o.status='yes'))
  || case when near or office then jsonb_build_object('phone',p.phone,'upi',p.upi) else '{}'::jsonb end
  || case when office then jsonb_build_object('police_file',p.police_file,'police_note',p.police_note,'blocked',p.blocked) else '{}'::jsonb end $$;

create function hk.job(j public.jobs) returns jsonb language sql stable security definer set search_path='' as $$
  select to_jsonb(j) - 'created_at' || jsonb_build_object('by',(select coalesce(nullif(p.org,''),p.name) from public.people p where p.id=j.owner),
    'have',(select count(*) from public.offers o where o.job=j.id and o.status='yes')) $$;

create function hk.busy(p_worker uuid, j public.jobs) returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.offers o join public.jobs k on k.id=o.job where o.worker=p_worker and o.status='yes' and k.id<>j.id and k.status<>'closed'
    and k.starts <= j.starts+j.days-1 and j.starts <= k.starts+k.days-1) $$;

create function hk.settle(p_job bigint) returns void language sql security definer set search_path='' as $$
  update public.jobs j set status = case when (select count(*) from public.offers o where o.job=j.id and o.status='yes') >= j.need then 'full' else 'open' end
  where j.id=p_job and j.status<>'closed' $$;

create function hk.mine(p_job bigint) returns public.jobs language plpgsql security definer set search_path='' as $$
declare j public.jobs; begin
  perform hk.me('employer');
  select * into j from public.jobs where id=p_job and owner=auth.uid() for update;
  if j.id is null then raise exception 'not_found'; end if;
  return j; end $$;

-- ---------- what the website calls ----------
create function public.my_data() returns jsonb language plpgsql stable security definer set search_path='' as $$
declare m public.people := hk.me('any'); st boolean := m.role='staff'; js bigint[]; begin
  select coalesce(array_agg(id),'{}') into js from public.jobs j where st or j.owner=m.id
    or (m.role='worker' and ((j.status='open' and j.starts+j.days-1 >= hk.today()) or exists(select 1 from public.offers o where o.job=j.id and o.worker=m.id)));
  return jsonb_build_object(
    'me', hk.person(m,true,true), 'today', hk.today(),
    'jobs', (select coalesce(jsonb_agg(hk.job(j) order by j.id desc),'[]') from public.jobs j where j.id=any(js)),
    'offers', (select coalesce(jsonb_agg(to_jsonb(o)-'created_at' order by o.id),'[]') from public.offers o where o.job=any(js) and (m.role<>'worker' or o.worker=m.id)),
    'days', (select coalesce(jsonb_agg(to_jsonb(d) order by d.job,d.day,d.worker),'[]') from public.days d where d.job=any(js) and (m.role<>'worker' or d.worker=m.id)),
    'pays', (select coalesce(jsonb_agg(to_jsonb(p) order by p.id desc),'[]') from public.pays p where p.job=any(js) and (m.role<>'worker' or p.worker=m.id)),
    'people', case when st then (select coalesce(jsonb_agg(hk.person(p,true,true) order by p.created_at, p.id),'[]') from public.people p)
      when m.role='employer' then (select coalesce(jsonb_agg(hk.person(p,exists(select 1 from public.offers o where o.job=any(js) and o.worker=p.id and o.status='yes'),false) order by p.created_at, p.id),'[]') from public.people p where exists(select 1 from public.offers o where o.job=any(js) and o.worker=p.id))
      else (select coalesce(jsonb_agg(hk.person(p,true,false)-'upi' order by p.created_at, p.id),'[]') from public.people p where exists(select 1 from public.offers o join public.jobs j on j.id=o.job where o.worker=m.id and o.status='yes' and j.owner=p.id)) end,
    'notes', (select coalesce(jsonb_agg(to_jsonb(n)-'who' order by n.id desc),'[]') from (select * from public.notes where who=m.id order by id desc limit 40) n),
    'classes', (select coalesce(jsonb_agg(to_jsonb(c) || jsonb_build_object('taken',(select count(*) from public.joins i where i.class=c.id),'joined',exists(select 1 from public.joins i where i.class=c.id and i.worker=m.id)) order by c.day, c.id),'[]') from public.classes c where c.day>=hk.today()),
    'enquiries', case when st then (select coalesce(jsonb_agg(to_jsonb(e) order by e.id desc),'[]') from public.enquiries e) else '[]'::jsonb end); end $$;

create function public.save_profile(name text, org text, district int, place text, trades int[], years int, wage int, about text, free boolean, upi text) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('any'); begin
  if exists(select 1 from unnest(save_profile.trades) t where t not between 0 and 8) then raise exception 'check_form'; end if;
  update public.people p set name=trim(save_profile.name), org=left(trim(save_profile.org),80), district=save_profile.district, place=left(trim(save_profile.place),80), trades=save_profile.trades,
    years=save_profile.years, wage=save_profile.wage, about=left(trim(save_profile.about),300), free=save_profile.free, upi=left(trim(save_profile.upi),80) where p.id=m.id; end $$;

create function public.send_certificate(file text) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('worker'); begin
  if file not like m.id::text||'/%' then raise exception 'check_form'; end if;
  if m.police='ok' then raise exception 'already_done'; end if;
  update public.people set police='sent', police_file=left(file,200), police_note='' where id=m.id;
  insert into public.notes(who,kind,name) select id,'cert_sent',m.name from public.people where role='staff'; end $$;

create function public.post_job(trade int, need int, district int, place text, starts date, days int, at text, wage int, note text) returns bigint language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('employer'); i bigint; begin
  if starts < hk.today() then raise exception 'past_date'; end if;
  insert into public.jobs(owner,trade,need,district,place,starts,days,at,wage,note) values(m.id,trade,need,district,trim(place),starts,days,at,wage,left(trim(note),500)) returning id into i;
  return i; end $$;

create function public.close_job(job bigint) returns void language plpgsql security definer set search_path='' as $$
declare j public.jobs := hk.mine(close_job.job); m public.people := hk.me('employer'); begin
  if j.status='closed' then raise exception 'already_done'; end if;
  update public.jobs set status='closed' where id=j.id;
  update public.offers o set status='no' where o.job=j.id and o.status='waiting';
  insert into public.notes(who,kind,job,name) select o.worker,'job_closed',j.id,coalesce(nullif(m.org,''),m.name) from public.offers o where o.job=j.id and o.status='yes' order by o.id; end $$;

create function public.find_workers(job bigint) returns jsonb language plpgsql security definer set search_path='' as $$
declare j public.jobs := hk.mine(find_workers.job); begin
  return (select coalesce(jsonb_agg(x.v),'[]') from (select hk.person(p,false,false) v from public.people p
    where p.role='worker' and p.free and not p.blocked and p.police='ok' and p.aadhaar and j.trade=any(p.trades)
      and not exists(select 1 from public.offers o where o.job=j.id and o.worker=p.id) and not hk.busy(p.id,j)
    order by p.district<>j.district, (select avg(o.stars) from public.offers o where o.worker=p.id) desc nulls last, p.years desc, p.name limit 50) x); end $$;

create function public.ask_worker(job bigint, worker uuid) returns void language plpgsql security definer set search_path='' as $$
declare j public.jobs := hk.mine(ask_worker.job); m public.people := hk.me('employer'); w public.people; begin
  if j.status<>'open' then raise exception 'job_full'; end if;
  select * into w from public.people p where p.id=ask_worker.worker and p.role='worker' and not p.blocked and p.police='ok' and p.aadhaar;
  if w.id is null then raise exception 'not_found'; end if;
  if exists(select 1 from public.offers o where o.job=j.id and o.worker=w.id) then raise exception 'already_done'; end if;
  insert into public.offers(job,worker,src) values(j.id,w.id,'employer');
  perform hk.note(w.id,'asked',j.id,coalesce(nullif(m.org,''),m.name)); end $$;

create function public.apply_job(job bigint) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('worker'); j public.jobs; begin
  if m.police<>'ok' or not m.aadhaar then raise exception 'not_checked'; end if;
  select * into j from public.jobs k where k.id=apply_job.job for update;
  if j.id is null then raise exception 'not_found'; end if;
  if j.status<>'open' then raise exception 'job_full'; end if;
  if exists(select 1 from public.offers o where o.job=j.id and o.worker=m.id) then raise exception 'already_done'; end if;
  if hk.busy(m.id,j) then raise exception 'busy'; end if;
  insert into public.offers(job,worker,src) values(j.id,m.id,'worker');
  perform hk.note(j.owner,'applied',j.id,m.name); end $$;

create function public.answer(offer bigint, yes boolean) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('any'); o public.offers; j public.jobs; begin
  select * into o from public.offers where id=offer;
  select * into j from public.jobs where id=o.job for update;
  select * into o from public.offers where id=offer for update;
  if o.id is null or not ((o.src='employer' and o.worker=m.id) or (o.src='worker' and j.owner=m.id)) then raise exception 'not_found'; end if;
  if o.status<>'waiting' then raise exception 'already_done'; end if;
  if yes and j.status<>'open' then raise exception 'job_full'; end if;
  if yes then perform 1 from public.people where id=o.worker for update; end if;
  if yes and hk.busy(o.worker,j) then raise exception 'busy'; end if;
  update public.offers set status=case when yes then 'yes' else 'no' end where id=o.id;
  perform hk.settle(j.id);
  if o.src='employer' then perform hk.note(j.owner,case when yes then 'worker_yes' else 'worker_no' end,j.id,m.name);
  else perform hk.note(o.worker,case when yes then 'chosen' else 'not_chosen' end,j.id,coalesce(nullif(m.org,''),m.name)); end if; end $$;

create function public.cancel_offer(offer bigint) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('any'); o public.offers; j public.jobs; begin
  select * into o from public.offers where id=offer;
  select * into j from public.jobs where id=o.job for update;
  if o.id is null or not (o.worker=m.id or j.owner=m.id) then raise exception 'not_found'; end if;
  if o.status='no' or j.status='closed' then raise exception 'already_done'; end if;
  if exists(select 1 from public.days d where d.job=j.id and d.worker=o.worker and d.present) then raise exception 'work_started'; end if;
  update public.offers set status='no' where id=o.id and status<>'no';
  perform hk.settle(j.id);
  if o.worker=m.id then perform hk.note(j.owner,'worker_left',j.id,m.name); else perform hk.note(o.worker,'not_needed',j.id,coalesce(nullif(m.org,''),m.name)); end if; end $$;

create function public.check_in(job bigint) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('worker'); j public.jobs; begin
  select k.* into j from public.jobs k join public.offers o on o.job=k.id and o.worker=m.id and o.status='yes' where k.id=check_in.job;
  if j.id is null then raise exception 'not_found'; end if;
  if j.status='closed' or hk.today() not between j.starts and j.starts+j.days-1 then raise exception 'not_today'; end if;
  if exists(select 1 from public.days d where d.job=j.id and d.worker=m.id and d.day=hk.today()) then raise exception 'already_done'; end if;
  insert into public.days(job,worker,day,present,src) values(j.id,m.id,hk.today(),true,'worker'); end $$;

create function public.mark_day(job bigint, worker uuid, day date, present boolean) returns void language plpgsql security definer set search_path='' as $$
declare j public.jobs := hk.mine(mark_day.job); begin
  if not exists(select 1 from public.offers o where o.job=j.id and o.worker=mark_day.worker and o.status='yes') then raise exception 'not_found'; end if;
  if mark_day.day > hk.today() or mark_day.day not between j.starts and j.starts+j.days-1 then raise exception 'not_today'; end if;
  if exists(select 1 from public.days d where d.job=j.id and d.worker=mark_day.worker and d.day=mark_day.day and d.pay is not null) then raise exception 'already_paid'; end if;
  insert into public.days(job,worker,day,present,src) values(j.id,mark_day.worker,mark_day.day,mark_day.present,'employer')
    on conflict on constraint days_pkey do update set present=excluded.present, src='employer'; end $$;

create function public.pay_worker(job bigint, worker uuid, how text, ref text) returns bigint language plpgsql security definer set search_path='' as $$
declare j public.jobs := hk.mine(pay_worker.job); m public.people := hk.me('employer'); c int; i bigint; begin
  select count(*) into c from public.days d where d.job=j.id and d.worker=pay_worker.worker and d.present and d.pay is null;
  if c=0 then raise exception 'nothing_due'; end if;
  insert into public.pays(job,worker,amount,days,how,ref) values(j.id,pay_worker.worker,c*j.wage,c,pay_worker.how,left(trim(pay_worker.ref),60)) returning id into i;
  update public.days d set pay=i where d.job=j.id and d.worker=pay_worker.worker and d.present and d.pay is null;
  perform hk.note(pay_worker.worker,'paid',j.id,coalesce(nullif(m.org,''),m.name));
  return i; end $$;

create function public.got_pay(pay bigint) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('worker'); p public.pays; begin
  update public.pays x set got=true where x.id=got_pay.pay and x.worker=m.id and not x.got returning * into p;
  if p.id is null then raise exception 'already_done'; end if;
  perform hk.note((select owner from public.jobs where id=p.job),'got',p.job,m.name); end $$;

create function public.rate(offer bigint, stars int) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('employer'); begin
  if stars not between 1 and 5 then raise exception 'check_form'; end if;
  update public.offers o set stars=rate.stars from public.jobs j where o.id=rate.offer and j.id=o.job and j.owner=m.id and o.status='yes'
    and exists(select 1 from public.days d where d.job=j.id and d.worker=o.worker and d.present);
  if not found then raise exception 'not_found'; end if; end $$;

create function public.read_notes() returns void language plpgsql security definer set search_path='' as $$
begin perform hk.me('any'); update public.notes set seen=true where who=auth.uid() and not seen; end $$;

create function public.join_class(class bigint) returns void language plpgsql security definer set search_path='' as $$
declare m public.people := hk.me('worker'); c public.classes; begin
  select * into c from public.classes x where x.id=join_class.class for update;
  if c.id is null or c.day<hk.today() then raise exception 'not_found'; end if;
  if exists(select 1 from public.joins i where i.class=c.id and i.worker=m.id) then raise exception 'already_done'; end if;
  if (select count(*) from public.joins i where i.class=c.id) >= c.seats then raise exception 'job_full'; end if;
  insert into public.joins(class,worker) values(c.id,m.id); end $$;

create function public.send_enquiry(name text, phone text, msg text) returns void language plpgsql security definer set search_path='' as $$
begin
  if (select count(*) from public.enquiries e where e.phone=send_enquiry.phone and e.created_at>now()-interval '1 day')>=3 or (select count(*) from public.enquiries e where e.created_at>now()-interval '1 hour')>=100 then raise exception 'too_many'; end if;
  insert into public.enquiries(name,phone,msg) values(trim(name),phone,trim(msg)); end $$;

-- office
create function public.decide_certificate(worker uuid, ok boolean, note text) returns void language plpgsql security definer set search_path='' as $$
begin perform hk.me('staff');
  update public.people p set police=case when ok then 'ok' else 'no' end, police_note=case when ok then '' else left(trim(note),200) end where p.id=worker and p.role='worker' and p.police in('sent','ok');
  if not found then raise exception 'not_found'; end if;
  perform hk.note(worker,case when ok then 'cert_ok' else 'cert_no' end,null,''); end $$;
create function public.set_aadhaar(worker uuid, ok boolean) returns void language plpgsql security definer set search_path='' as $$
begin perform hk.me('staff'); update public.people p set aadhaar=ok where p.id=worker and p.role='worker';
  if not found then raise exception 'not_found'; end if;
  if ok then perform hk.note(worker,'aadhaar_ok',null,''); end if; end $$;
create function public.block_person(person uuid, stop boolean) returns void language plpgsql security definer set search_path='' as $$
begin perform hk.me('staff'); update public.people p set blocked=stop where p.id=person and p.role<>'staff'; if not found then raise exception 'not_found'; end if; end $$;
create function public.finish_enquiry(enquiry bigint) returns void language plpgsql security definer set search_path='' as $$
begin perform hk.me('staff'); update public.enquiries set done=true where id=enquiry; end $$;
create function public.add_class(title text, place text, day date, seats int) returns void language plpgsql security definer set search_path='' as $$
begin perform hk.me('staff'); if day<hk.today() then raise exception 'past_date'; end if; insert into public.classes(title,place,day,seats) values(trim(title),trim(place),day,seats); end $$;

-- who may call what
revoke execute on all functions in schema public from public, anon, authenticated;
revoke execute on all functions in schema hk from public, anon, authenticated;
grant execute on function public.my_data(), public.save_profile(text,text,int,text,int[],int,int,text,boolean,text), public.send_certificate(text), public.post_job(int,int,int,text,date,int,text,int,text), public.close_job(bigint),
  public.find_workers(bigint), public.ask_worker(bigint,uuid), public.apply_job(bigint), public.answer(bigint,boolean), public.cancel_offer(bigint), public.check_in(bigint), public.mark_day(bigint,uuid,date,boolean), public.pay_worker(bigint,uuid,text,text),
  public.got_pay(bigint), public.rate(bigint,int), public.read_notes(), public.join_class(bigint), public.decide_certificate(uuid,boolean,text), public.set_aadhaar(uuid,boolean), public.block_person(uuid,boolean),
  public.finish_enquiry(bigint), public.add_class(text,text,date,int) to authenticated;
grant execute on function public.send_enquiry(text,text,text) to anon, authenticated;
grant all on all tables in schema public to service_role;

-- police certificates: a private folder per worker, readable only by that worker and the office
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('certificates','certificates',false,5242880,array['image/jpeg','image/png','application/pdf']);
create function public.is_staff() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.people where id=auth.uid() and role='staff' and not blocked) $$;
revoke execute on function public.is_staff() from public, anon; grant execute on function public.is_staff() to authenticated;
create policy "worker adds own certificate" on storage.objects for insert to authenticated with check(bucket_id='certificates' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "worker and office read" on storage.objects for select to authenticated using(bucket_id='certificates' and ((storage.foldername(name))[1]=(select auth.uid())::text or (select public.is_staff())));
