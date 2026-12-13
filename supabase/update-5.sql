-- Ettqan platform, update 5
-- 1) Real device limit: each browser gets a device key, sent with every request
--    (header x-etq-dev). A student's data opens only on a registered device.
-- 2) "Learning right now": who is on the site and what they are doing.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

-- ---------- devices ----------
create table if not exists public.devices (
  id text primary key,                 -- sid || '_' || device key
  sid text not null,
  did text not null,
  data jsonb not null default '{}'::jsonb,   -- name, os, br, type, city
  first bigint not null default public.now_ms(),
  last bigint not null default public.now_ms()
);
create index if not exists devices_sid on public.devices (sid);
alter table public.devices enable row level security;
drop policy if exists devices_admin on public.devices;
create policy devices_admin on public.devices for all using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.devices to authenticated;

-- the device key the browser sent with this request
create or replace function public.dev_key() returns text
language sql stable as $$
  select left(coalesce(nullif(current_setting('request.headers', true), '')::json->>'x-etq-dev', ''), 64)
$$;

-- device-limit settings from the dashboard
create or replace function public.dev_cfg() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce((select data->'settings'->'dev' from public.content where id = 'm:admin'),
                  '{"on": true, "max": 2, "policy": "oldest"}'::jsonb)
$$;

create or replace function public.dev_max(p_sid text) returns int
language sql stable security definer set search_path = public as $$
  select greatest(1, coalesce(nullif(public.dev_cfg()->>'max', '')::int, 2)
    + coalesce((select nullif(data->'devExtra'->>p_sid, '')::int from public.content where id = 'm:admin'), 0))
$$;

-- is this request coming from a device registered for this student?
create or replace function public.dev_ok(p_sid text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((public.dev_cfg()->>'on')::boolean, true) is not true
      or public.is_admin()
      or exists (select 1 from public.devices where id = p_sid || '_' || public.dev_key() and public.dev_key() <> '')
$$;

-- the student id, only on a registered device (every student RPC and policy uses this)
create or replace function public.my_sid() returns text
language sql stable security definer set search_path = public as $$
  select id from public.students
  where auth.uid() is not null and auth_id = auth.uid() and public.dev_ok(id)
$$;

-- same, without the device check (only for signing a device in)
create or replace function public.my_sid_any() returns text
language sql stable security definer set search_path = public as $$
  select id from public.students where auth.uid() is not null and auth_id = auth.uid()
$$;

-- profile: says 'dev' when this device is not (or no longer) registered
create or replace function public.me(p_login boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare s public.students; v_at bigint := public.now_ms();
begin
  if auth.uid() is null then return null; end if;
  select * into s from public.students where auth_id = auth.uid();
  if not found then return jsonb_build_object('admin', public.is_admin()); end if;
  if not public.dev_ok(s.id) and not public.is_admin() then
    return jsonb_build_object('dev', 'out', 'id', s.id, 'admin', false);
  end if;
  if p_login and s.active then
    update public.students set data = data || jsonb_build_object('lastLogin', v_at) where id = s.id;
    insert into public.events (sid, at, data) values (s.id, v_at,
      jsonb_build_object('t', 'login', 'sid', s.id, 'cid', '', 'at', v_at, 'amt', 0));
    select * into s from public.students where id = s.id;
  end if;
  return jsonb_build_object('id', s.id, 'email', s.email, 'active', s.active, 'data', s.data, 'admin', public.is_admin());
end $$;

-- called right after the student types their password (or signs up)
-- returns ok | kicked:<old device name> | blocked
create or replace function public.dev_hello(p_info jsonb) returns text
language plpgsql security definer set search_path = public as $$
declare v_sid text := public.my_sid_any(); v_key text := public.dev_key(); v_at bigint := public.now_ms();
  v_cfg jsonb := public.dev_cfg(); v_max int; v_n int; v_old record; v_name text; v_lid text;
  v_info jsonb;
begin
  if v_sid is null then raise exception 'not_student'; end if;
  if v_key = '' or length(v_key) < 8 then raise exception 'no_device'; end if;
  v_info := jsonb_build_object('name', public.clip(p_info->>'name', 60), 'os', public.clip(p_info->>'os', 40),
    'br', public.clip(p_info->>'br', 40), 'type', case when p_info->>'type' in ('phone','tablet','desktop') then p_info->>'type' else 'desktop' end,
    'city', public.clip(p_info->>'city', 40));
  v_name := coalesce(nullif(v_info->>'name', ''), 'جهاز');
  if exists (select 1 from public.devices where id = v_sid || '_' || v_key) then
    update public.devices set last = v_at, data = v_info where id = v_sid || '_' || v_key;
    return 'ok';
  end if;
  v_max := public.dev_max(v_sid);
  select count(*) into v_n from public.devices where sid = v_sid;
  if coalesce((v_cfg->>'on')::boolean, true) and v_n >= v_max then
    if coalesce(v_cfg->>'policy', 'oldest') = 'block' then
      v_lid := 'dl' || (v_at % 100000000)::text || substr(md5(random()::text), 1, 3);
      insert into public.items (id, kind, sid, data, at) values (v_lid, 'devlog', v_sid,
        jsonb_build_object('id', v_lid, 'sid', v_sid, 'at', v_at, 'kind', 'block', 'dev', v_name), v_at);
      perform public.note_add('device', v_sid, 'منع جهاز جديد لطالب وصل لحد الأجهزة', 'A new device was blocked: device limit reached', 'devices');
      return 'blocked';
    end if;
    -- sign out the oldest devices until there is room
    for v_old in select * from public.devices where sid = v_sid order by last asc limit (v_n - v_max + 1) loop
      delete from public.devices where id = v_old.id;
      v_lid := 'dl' || (v_at % 100000000)::text || substr(md5(random()::text), 1, 3);
      insert into public.items (id, kind, sid, data, at) values (v_lid, 'devlog', v_sid,
        jsonb_build_object('id', v_lid, 'sid', v_sid, 'at', v_at, 'kind', 'kick', 'dev', coalesce(v_old.data->>'name', 'جهاز')), v_at);
    end loop;
    insert into public.devices (id, sid, did, data, first, last) values (v_sid || '_' || v_key, v_sid, v_key, v_info, v_at, v_at);
    return 'kicked:' || coalesce(v_old.data->>'name', '');
  end if;
  insert into public.devices (id, sid, did, data, first, last) values (v_sid || '_' || v_key, v_sid, v_key, v_info, v_at, v_at);
  return 'ok';
end $$;

-- ---------- presence: who is online and what they are doing ----------
alter table public.students add column if not exists doing text not null default '';

create or replace function public.students_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' and auth.uid() is not null and not public.is_admin() then
    new.id := old.id; new.auth_id := old.auth_id; new.email := old.email; new.active := old.active;
    if current_setting('etq.ping', true) is distinct from '1' then new.seen := old.seen; new.doing := old.doing; end if;
  end if;
  new.data := coalesce(new.data, '{}'::jsonb) - 'pw'
              || jsonb_build_object('id', new.id, 'email', new.email, 'active', new.active);
  if tg_op = 'UPDATE' and new.data = old.data and (new.seen <> old.seen or new.doing <> old.doing) then
    new.updated_at := old.updated_at;   -- a ping alone is not a profile change
  else
    new.updated_at := now();
  end if;
  return new;
end $$;

drop function if exists public.ping();
-- returns 'ok', or 'dev' when this device was signed out
create or replace function public.ping(p_where text default '') returns text
language plpgsql security definer set search_path = public as $$
declare v_sid text := public.my_sid();
begin
  if v_sid is null then
    if public.my_sid_any() is not null and not public.is_admin() then return 'dev'; end if;
    return 'none';
  end if;
  perform set_config('etq.ping', '1', true);
  update public.students set seen = public.now_ms(), doing = public.clip(p_where, 120) where id = v_sid and active;
  update public.devices set last = public.now_ms() where id = v_sid || '_' || public.dev_key();
  return 'ok';
end $$;

-- ---------- backups include devices ----------
create or replace function public.backup_take(p_kind text default 'auto') returns bigint
language plpgsql security definer set search_path = public as $$
declare v jsonb; v_id bigint; v_keep int;
begin
  v := jsonb_build_object(
    'v', 2, 'at', public.now_ms(),
    'content', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.content t),
    'students', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.students t),
    'enrollments', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.enrollments t),
    'orders', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.orders t),
    'certs', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.certs t),
    'items', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.items t),
    'devices', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.devices t),
    'notes', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.notes t),
    'stats_daily', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.stats_daily t),
    'events', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from (select * from public.events order by at desc limit 20000) t),
    'admins', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.admins t));
  insert into public.backups (kind, size, data) values (coalesce(p_kind, 'auto'), length(v::text), v) returning id into v_id;
  select coalesce(nullif(data->'bk'->>'keep', '')::int, 30) into v_keep from public.content where id = 'm:admin';
  v_keep := greatest(7, least(90, coalesce(v_keep, 30)));
  delete from public.backups where id not in (select id from public.backups order by at desc limit v_keep);
  return v_id;
end $$;

-- ---------- permissions ----------
revoke execute on function public.dev_hello(jsonb), public.ping(text), public.my_sid_any(), public.dev_ok(text),
  public.dev_max(text), public.dev_cfg() from public, anon;
grant execute on function public.dev_hello(jsonb), public.ping(text), public.my_sid_any(), public.dev_ok(text),
  public.dev_max(text), public.dev_cfg() to authenticated;
grant execute on function public.dev_key() to anon, authenticated;

notify pgrst, 'reload schema';
