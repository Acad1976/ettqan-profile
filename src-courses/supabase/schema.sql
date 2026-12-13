-- =====================================================================
-- Ettqan trial launch: database for the student site and the admin dashboard
-- Paste all of this into Supabase > SQL Editor > New query, then press Run.
-- Safe to run once on a new, empty project.
-- =====================================================================

-- ---------- helpers ----------
create or replace function public.now_ms() returns bigint
language sql volatile as $$ select (extract(epoch from clock_timestamp()) * 1000)::bigint $$;

create or replace function public.gid(p text) returns text
language sql volatile as $$ select p || to_hex(public.now_ms()) || substr(md5(random()::text), 1, 5) $$;

create or replace function public.digits8(p text) returns text
language sql immutable as $$ select right(regexp_replace(coalesce(p, ''), '\D', '', 'g'), 8) $$;

-- ---------- tables ----------
-- admins: auth users allowed into the dashboard
create table public.admins (
  auth_id uuid primary key,
  created_at timestamptz not null default now()
);

-- content: courses ("c:<course id>"), public lists ("m:instructors", "m:qt"),
-- and dashboard-only settings ("m:quizzes", "m:admin")
create table public.content (
  id text primary key,
  pub boolean not null default false,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- students: one row per learner. auth_id links to the login account.
create table public.students (
  id text primary key,
  auth_id uuid unique,
  email text not null,
  active boolean not null default true,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index students_email_key on public.students (lower(email));

create table public.enrollments (
  id text primary key,            -- "<student id>|<course id>"
  sid text not null,
  cid text not null,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
create index enrollments_sid on public.enrollments (sid);

create table public.orders (
  id text primary key,            -- order number
  sid text,
  data jsonb not null,
  created_at timestamptz not null default now()
);
create index orders_sid on public.orders (sid);

create table public.certs (
  id text primary key,            -- certificate number
  sid text,
  cid text,
  data jsonb not null,
  created_at timestamptz not null default now()
);
create index certs_sid on public.certs (sid);

create table public.events (
  id text primary key default public.gid('e'),
  sid text,
  at bigint not null default public.now_ms(),
  data jsonb not null
);
create index events_at on public.events (at desc);

create table public.notes (
  id text primary key default public.gid('n'),
  at bigint not null default public.now_ms(),
  data jsonb not null
);

-- ---------- who is calling ----------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and exists (select 1 from public.admins where auth_id = auth.uid())
$$;

create or replace function public.my_sid() returns text
language sql stable security definer set search_path = public as $$
  select id from public.students where auth.uid() is not null and auth_id = auth.uid()
$$;

-- ---------- guards: a student can edit their profile and progress, nothing else ----------
create or replace function public.students_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' and auth.uid() is not null and not public.is_admin() then
    new.id := old.id; new.auth_id := old.auth_id; new.email := old.email; new.active := old.active;
  end if;
  new.data := coalesce(new.data, '{}'::jsonb) - 'pw'
              || jsonb_build_object('id', new.id, 'email', new.email, 'active', new.active);
  new.updated_at := now();
  return new;
end $$;
create trigger students_guard before insert or update on public.students
for each row execute function public.students_guard();

create or replace function public.enrollments_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    new.id := old.id; new.sid := old.sid; new.cid := old.cid;
    new.data := new.data || jsonb_build_object('sid', old.sid, 'cid', old.cid,
      'at', old.data->'at', 'by', old.data->'by');
    if old.data ? 'completed' then new.data := new.data || jsonb_build_object('completed', old.data->'completed'); end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
create trigger enrollments_guard before update on public.enrollments
for each row execute function public.enrollments_guard();

-- ---------- new login account -> student row ----------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_id text; v_n text; v_ph text; v_at bigint := public.now_ms();
begin
  select id into v_id from public.students where lower(email) = lower(new.email);
  if v_id is not null then
    -- the dashboard added this student before they signed up: link the account
    update public.students set auth_id = new.id where id = v_id and auth_id is null;
    return new;
  end if;
  v_n := nullif(trim(coalesce(new.raw_user_meta_data->>'name', '')), '');
  if v_n is null then v_n := split_part(new.email, '@', 1); end if;
  v_ph := public.digits8(new.raw_user_meta_data->>'phone');
  v_id := 'u' || substr(replace(new.id::text, '-', ''), 1, 12);
  insert into public.students (id, auth_id, email, data) values (v_id, new.id, new.email,
    jsonb_build_object('name', jsonb_build_array(v_n, v_n),
      'phone', case when v_ph <> '' then '+968 ' || v_ph else '' end,
      'country', 'OM', 'city', 'مسقط', 'joined', v_at, 'site', true));
  insert into public.events (sid, at, data) values (v_id, v_at,
    jsonb_build_object('t', 'signup', 'sid', v_id, 'cid', '', 'at', v_at, 'amt', 0));
  insert into public.notes (at, data) values (v_at, jsonb_build_object('t', 'signup', 'sid', v_id,
    'text', jsonb_build_array('طالب جديد سجّل: ' || v_n, 'New student signed up: ' || v_n),
    'at', v_at, 'go', 'students', 'read', false));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- ---------- row level security ----------
alter table public.admins enable row level security;
alter table public.content enable row level security;
alter table public.students enable row level security;
alter table public.enrollments enable row level security;
alter table public.orders enable row level security;
alter table public.certs enable row level security;
alter table public.events enable row level security;
alter table public.notes enable row level security;

create policy content_read on public.content for select using (pub or public.is_admin());
create policy content_admin on public.content for all using (public.is_admin()) with check (public.is_admin());

create policy students_read on public.students for select using (auth_id = auth.uid() or public.is_admin());
create policy students_self on public.students for update using (auth_id = auth.uid()) with check (auth_id = auth.uid());
create policy students_admin on public.students for all using (public.is_admin()) with check (public.is_admin());

create policy enr_read on public.enrollments for select using (sid = public.my_sid() or public.is_admin());
create policy enr_self on public.enrollments for update using (sid = public.my_sid()) with check (sid = public.my_sid());
create policy enr_admin on public.enrollments for all using (public.is_admin()) with check (public.is_admin());

create policy orders_read on public.orders for select using (sid = public.my_sid() or public.is_admin());
create policy orders_admin on public.orders for all using (public.is_admin()) with check (public.is_admin());

create policy certs_read on public.certs for select using (sid = public.my_sid() or public.is_admin());
create policy certs_admin on public.certs for all using (public.is_admin()) with check (public.is_admin());

create policy events_self on public.events for insert
  with check (sid = public.my_sid() and data->>'t' in ('lesson', 'quiz', 'quizf'));
create policy events_admin on public.events for all using (public.is_admin()) with check (public.is_admin());

create policy notes_admin on public.notes for all using (public.is_admin()) with check (public.is_admin());

-- ---------- functions the site calls ----------
-- before sign-up: is the email or phone already used?
create or replace function public.signup_check(p_email text, p_phone text) returns text
language sql stable security definer set search_path = public as $$
  select case
    when exists (select 1 from auth.users where lower(email) = lower(trim(p_email))) then 'email'
    when length(public.digits8(p_phone)) = 8 and exists (
      select 1 from public.students
      where public.digits8(data->>'phone') = public.digits8(p_phone)
        and lower(email) <> lower(trim(p_email))) then 'phone'
  end
$$;

-- sign in with a phone number
create or replace function public.email_for_phone(p_phone text) returns text
language sql stable security definer set search_path = public as $$
  select email from public.students
  where auth_id is not null and length(public.digits8(p_phone)) = 8
    and public.digits8(data->>'phone') = public.digits8(p_phone)
  limit 1
$$;

-- the signed-in student's own row (and a login event when p_login)
create or replace function public.me(p_login boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare s public.students; v_at bigint := public.now_ms();
begin
  if auth.uid() is null then return null; end if;
  select * into s from public.students where auth_id = auth.uid();
  if not found then return jsonb_build_object('admin', public.is_admin()); end if;
  if p_login and s.active then
    update public.students set data = data || jsonb_build_object('lastLogin', v_at) where id = s.id;
    insert into public.events (sid, at, data) values (s.id, v_at,
      jsonb_build_object('t', 'login', 'sid', s.id, 'cid', '', 'at', v_at, 'amt', 0));
    select * into s from public.students where id = s.id;
  end if;
  return jsonb_build_object('id', s.id, 'email', s.email, 'active', s.active, 'data', s.data, 'admin', public.is_admin());
end $$;

-- buy a course (payment is simulated during the trial)
create or replace function public.buy(p_cid text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_sid text := public.my_sid(); v_c jsonb; v_n bigint; v_price numeric; v_o jsonb;
  v_name text; v_at bigint := public.now_ms();
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  if not (select active from public.students where id = v_sid) then raise exception 'suspended'; end if;
  select data into v_c from public.content where id = 'c:' || p_cid;
  if v_c is null or coalesce(v_c->>'status', '') <> 'pub' then raise exception 'course_unavailable'; end if;
  if exists (select 1 from public.enrollments where id = v_sid || '|' || p_cid) then raise exception 'already_enrolled'; end if;
  lock table public.orders in share row exclusive mode;
  select greatest(10000, coalesce(max((data->>'no')::bigint), 10000)) + 1 into v_n from public.orders;
  v_price := coalesce((v_c->>'price')::numeric, 0);
  insert into public.enrollments (id, sid, cid, data) values (v_sid || '|' || p_cid, v_sid, p_cid,
    jsonb_build_object('sid', v_sid, 'cid', p_cid, 'at', v_at, 'done', '{}'::jsonb, 'quiz', '{}'::jsonb,
      'last', v_at, 'live', true, 'by', 'buy'));
  v_o := jsonb_build_object('no', v_n, 'sid', v_sid, 'cid', p_cid, 'amt', v_price, 'disc', 0, 'coupon', '',
    'cur', 'OMR', 'paidCur', 'USD', 'st', 'paid', 'at', v_at,
    'ref', 'AMW' || (100000000 + floor(random() * 900000000))::bigint, 'method', 'amwal', 'live', true);
  insert into public.orders (id, sid, data) values (v_n::text, v_sid, v_o);
  insert into public.events (sid, at, data) values (v_sid, v_at,
    jsonb_build_object('t', 'buy', 'sid', v_sid, 'cid', p_cid, 'at', v_at, 'amt', v_price));
  select data->'name'->>0 into v_name from public.students where id = v_sid;
  insert into public.notes (at, data) values (v_at, jsonb_build_object('t', 'order', 'sid', v_sid,
    'text', jsonb_build_array('طلب مدفوع جديد #' || v_n || ' من ' || v_name, 'New paid order #' || v_n || ' from ' || v_name),
    'at', v_at, 'go', 'orders', 'read', false));
  return v_o;
end $$;

-- issue the certificate once every visible lesson is done
create or replace function public.issue_cert(p_cid text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_sid text := public.my_sid(); v_e jsonb; v_c jsonb; v_total int; v_done int; v_no text;
  v_seq int; v_x jsonb; v_at bigint := public.now_ms();
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  select data into v_e from public.enrollments where id = v_sid || '|' || p_cid;
  if v_e is null then raise exception 'not_enrolled'; end if;
  select data into v_x from public.certs where sid = v_sid and cid = p_cid limit 1;
  if v_x is not null then return v_x; end if;
  select data into v_c from public.content where id = 'c:' || p_cid;
  select count(*), count(*) filter (where coalesce(v_e->'done', '{}'::jsonb) ? (it->>'id'))
    into v_total, v_done
    from jsonb_array_elements(coalesce(v_c->'chapters', '[]'::jsonb)) ch,
         jsonb_array_elements(coalesce(ch->'items', '[]'::jsonb)) it
    where coalesce((ch->>'hidden')::boolean, false) = false and coalesce((it->>'hidden')::boolean, false) = false;
  if v_total = 0 or v_done < v_total then raise exception 'not_complete'; end if;
  lock table public.certs in share row exclusive mode;
  select coalesce(max(nullif(substring(id from '(\d+)$'), '')::int), 400) + 1 into v_seq from public.certs;
  v_no := 'ETQ-' || to_char(now(), 'YY') || '-' || lpad(v_seq::text, 4, '0');
  v_x := jsonb_build_object('no', v_no, 'sid', v_sid, 'cid', p_cid, 'at', v_at, 'score', 100, 'st', 'issued', 'auto', true);
  insert into public.certs (id, sid, cid, data) values (v_no, v_sid, p_cid, v_x);
  update public.enrollments set data = data || jsonb_build_object('completed', v_at) where id = v_sid || '|' || p_cid;
  insert into public.events (sid, at, data) values (v_sid, v_at,
    jsonb_build_object('t', 'cert', 'sid', v_sid, 'cid', p_cid, 'at', v_at, 'amt', 0));
  return v_x;
end $$;

-- public certificate check
create or replace function public.verify_cert(p_no text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('no', c.id, 'cid', c.cid, 'at', c.data->'at', 'rev', coalesce(c.data->>'st', '') = 'revoked',
    'n', coalesce(s.data->'name'->>0, ''), 'code', coalesce(k.data->>'code', ''))
  from public.certs c
  left join public.students s on s.id = c.sid
  left join public.content k on k.id = 'c:' || c.cid
  where upper(c.id) = upper(trim(p_no))
  limit 1
$$;

-- internal functions are not callable from the browser
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.students_guard() from public, anon, authenticated;
revoke execute on function public.enrollments_guard() from public, anon, authenticated;
-- Access rights for the site (run once, after schema.sql).
-- Row level security still decides which rows each person can see or change.
grant usage on schema public to anon, authenticated;
grant select on public.content to anon;
grant select, insert, update, delete on public.content, public.students, public.enrollments,
  public.orders, public.certs, public.events, public.notes to authenticated;
revoke all on public.admins from anon, authenticated;
grant execute on function public.signup_check(text, text), public.email_for_phone(text),
  public.verify_cert(text), public.is_admin() to anon, authenticated;
grant execute on function public.me(boolean), public.buy(text), public.issue_cert(text),
  public.my_sid() to authenticated;
