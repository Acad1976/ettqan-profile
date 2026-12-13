-- =====================================================================
-- Ettqan trial, update 4: student questions, reviews, surveys, notifications,
-- abandoned carts, interest list, bundles, webinars, live presence, daily backups.
-- Paste into Supabase > SQL Editor > New query, then press Run.
-- =====================================================================

-- ---------- live presence: last time the student's page was open ----------
alter table public.students add column if not exists seen bigint not null default 0;

-- students_guard copies data fields; keep seen out of the student's own edits
create or replace function public.students_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' and auth.uid() is not null and not public.is_admin() then
    new.id := old.id; new.auth_id := old.auth_id; new.email := old.email; new.active := old.active;
    if current_setting('etq.ping', true) is distinct from '1' then new.seen := old.seen; end if;
  end if;
  new.data := coalesce(new.data, '{}'::jsonb) - 'pw'
              || jsonb_build_object('id', new.id, 'email', new.email, 'active', new.active);
  if tg_op = 'UPDATE' and new.data = old.data and new.seen <> old.seen then
    new.updated_at := old.updated_at;   -- a ping alone is not a profile change
  else
    new.updated_at := now();
  end if;
  return new;
end $$;

create or replace function public.ping() returns void
language plpgsql security definer set search_path = public as $$
begin
  perform set_config('etq.ping', '1', true);
  update public.students set seen = public.now_ms() where id = public.my_sid() and active;
end $$;

-- ---------- items: things students send and the dashboard answers ----------
-- kinds: ticket (question / support), review, comment (question on a lesson),
--        sresp (survey answer), cart (abandoned checkout), lead (interest list),
--        inbox (notification to a student), wreg (webinar registration)
create table if not exists public.items (
  id text primary key,
  kind text not null,
  sid text,
  cid text,
  data jsonb not null,
  at bigint not null default public.now_ms(),
  updated_at timestamptz not null default now()
);
create index if not exists items_kind on public.items (kind);
create index if not exists items_sid on public.items (sid);
alter table public.items enable row level security;
drop policy if exists items_admin on public.items;
drop policy if exists items_own on public.items;
create policy items_admin on public.items for all using (public.is_admin()) with check (public.is_admin());
create policy items_own on public.items for select using (sid is not null and sid = public.my_sid() and kind <> 'lead');
grant select, insert, update, delete on public.items to authenticated;

create or replace function public.clip(p text, n int) returns text
language sql immutable as $$ select left(trim(coalesce(p, '')), n) $$;

create or replace function public.note_add(p_t text, p_sid text, p_ar text, p_en text, p_go text) returns void
language sql security definer set search_path = public as $$
  insert into public.notes (at, data) values (public.now_ms(), jsonb_build_object('t', p_t, 'sid', p_sid,
    'text', jsonb_build_array(p_ar, p_en), 'at', public.now_ms(), 'go', p_go, 'read', false))
$$;

-- a student sends a question, a review, a lesson question or a survey answer
create or replace function public.item_add(p_kind text, p_cid text, p_data jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_sid text := public.my_sid(); v_at bigint := public.now_ms(); v_id text; v_d jsonb; v_n text; v_c text;
  v_txt text := public.clip(p_data->>'text', 2000);
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  if not (select active from public.students where id = v_sid) then raise exception 'suspended'; end if;
  select data->'name'->>0 into v_n from public.students where id = v_sid;
  select data->>'code' into v_c from public.content where id = 'c:' || coalesce(p_cid, '');
  if (select count(*) from public.items where sid = v_sid and at > v_at - 3600000 and kind in ('ticket','review','comment','sresp')) >= 30 then
    raise exception 'too_many';
  end if;
  if p_kind in ('review', 'comment', 'sresp') and not exists (select 1 from public.enrollments where id = v_sid || '|' || coalesce(p_cid, '')) then
    raise exception 'not_enrolled';
  end if;
  if p_kind = 'ticket' then
    if v_txt = '' then raise exception 'empty'; end if;
    v_id := 'tk' || (v_at % 100000000)::text || substr(md5(random()::text), 1, 3);
    v_d := jsonb_build_object('id', v_id, 'sid', v_sid, 'cid', coalesce(p_cid, ''),
      'cat', case when p_data->>'cat' in ('content','tech','pay','cert','other') then p_data->>'cat' else 'other' end,
      'st', 'open', 'pri', 'normal', 'subj', jsonb_build_array(public.clip(p_data->>'subj', 140), public.clip(p_data->>'subj', 140)),
      'msgs', jsonb_build_array(jsonb_build_object('by', 's', 't', jsonb_build_array(v_txt, v_txt), 'at', v_at)),
      'at', v_at, 'as', null, 'upd', v_at, 'rate', null, 'live', true);
    perform public.note_add('ticket', v_sid, 'سؤال جديد من ' || v_n || ': ' || public.clip(p_data->>'subj', 80),
      'New question from ' || v_n || ': ' || public.clip(p_data->>'subj', 80), 'support');
  elsif p_kind = 'review' then
    if exists (select 1 from public.items where kind = 'review' and sid = v_sid and cid = p_cid) then raise exception 'already_reviewed'; end if;
    v_id := 'rv' || v_sid || '_' || p_cid;
    v_d := jsonb_build_object('id', v_id, 'sid', v_sid, 'cid', p_cid,
      'stars', greatest(1, least(5, coalesce((p_data->>'stars')::int, 5))),
      'text', jsonb_build_array(v_txt, v_txt), 'st', 'pend', 'at', v_at, 'live', true);
    perform public.note_add('review', v_sid, 'تقييم جديد لدورة ' || coalesce(v_c, '') || ' من ' || v_n,
      'New review of ' || coalesce(v_c, '') || ' from ' || v_n, 'reviews');
  elsif p_kind = 'comment' then
    if v_txt = '' then raise exception 'empty'; end if;
    v_id := 'cm' || (v_at % 100000000)::text || substr(md5(random()::text), 1, 3);
    v_d := jsonb_build_object('id', v_id, 'sid', v_sid, 'cid', p_cid, 'item', public.clip(p_data->>'item', 80),
      'text', jsonb_build_array(v_txt, v_txt), 'st', 'pend', 'at', v_at, 'reply', null, 'live', true);
    perform public.note_add('comment', v_sid, 'سؤال على درس في ' || coalesce(v_c, '') || ' من ' || v_n,
      'Lesson question in ' || coalesce(v_c, '') || ' from ' || v_n, 'reviews');
  elsif p_kind = 'sresp' then
    v_id := 'sr' || v_sid || '_' || public.clip(p_data->>'sv', 40) || '_' || p_cid;
    if exists (select 1 from public.items where id = v_id) then raise exception 'already_answered'; end if;
    v_d := jsonb_build_object('id', v_id, 'sv', public.clip(p_data->>'sv', 40), 'sid', v_sid, 'cid', p_cid,
      'at', v_at, 'a', coalesce(p_data->'a', '{}'::jsonb), 'live', true);
  else
    raise exception 'bad_kind';
  end if;
  insert into public.items (id, kind, sid, cid, data, at) values (v_id, p_kind, v_sid, nullif(p_cid, ''), v_d, v_at);
  return v_d;
end $$;

-- a student adds a message to their own question
create or replace function public.ticket_msg(p_id text, p_text text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_sid text := public.my_sid(); v_at bigint := public.now_ms(); v_d jsonb; v_t text := public.clip(p_text, 2000); v_n text;
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  if v_t = '' then raise exception 'empty'; end if;
  select data into v_d from public.items where id = p_id and kind = 'ticket' and sid = v_sid for update;
  if v_d is null then raise exception 'not_found'; end if;
  v_d := v_d || jsonb_build_object('msgs', coalesce(v_d->'msgs', '[]'::jsonb) || jsonb_build_array(jsonb_build_object('by', 's', 't', jsonb_build_array(v_t, v_t), 'at', v_at)),
    'st', 'open', 'upd', v_at);
  update public.items set data = v_d, updated_at = now() where id = p_id;
  select data->'name'->>0 into v_n from public.students where id = v_sid;
  perform public.note_add('ticket', v_sid, 'رد جديد من ' || v_n || ' على سؤاله', 'New reply from ' || v_n, 'support');
  return v_d;
end $$;

-- notifications: mark all read
create or replace function public.inbox_read() returns void
language sql security definer set search_path = public as $$
  update public.items set data = data || '{"read":true}'::jsonb, updated_at = now()
  where kind = 'inbox' and sid = public.my_sid() and coalesce((data->>'read')::boolean, false) = false
$$;

-- abandoned checkout: the student opened the payment page
create or replace function public.cart_touch(p_cid text) returns void
language plpgsql security definer set search_path = public as $$
declare v_sid text := public.my_sid(); v_id text; v_at bigint := public.now_ms();
begin
  if v_sid is null or p_cid is null or p_cid = '' then return; end if;
  if exists (select 1 from public.enrollments where id = v_sid || '|' || p_cid) then return; end if;
  v_id := 'ct' || v_sid || '_' || p_cid;
  insert into public.items (id, kind, sid, cid, data, at) values (v_id, 'cart', v_sid, p_cid,
    jsonb_build_object('id', v_id, 'sid', v_sid, 'cid', p_cid, 'at', v_at, 'stage', 'checkout', 'rem', '[]'::jsonb, 'st', 'open', 'live', true), v_at)
  on conflict (id) do update set
    data = case when public.items.data->>'st' = 'open' then public.items.data || jsonb_build_object('at', v_at) else public.items.data end,
    updated_at = case when public.items.data->>'st' = 'open' then now() else public.items.updated_at end;
end $$;

-- interest list: anyone (signed in or not) leaves their details for a course or webinar
create or replace function public.lead_add(p_name text, p_phone text, p_email text, p_cid text, p_note text) returns text
language plpgsql security definer set search_path = public as $$
declare v_at bigint := public.now_ms(); v_id text; v_e text := lower(public.clip(p_email, 120)); v_ph text := public.digits8(p_phone);
  v_n text := public.clip(p_name, 80); v_sid text := public.my_sid();
begin
  if v_n = '' or (v_e = '' and v_ph = '') then raise exception 'missing'; end if;
  if v_e <> '' and v_e !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' then raise exception 'bad_email'; end if;
  if exists (select 1 from public.items where kind = 'lead' and at > v_at - 86400000
      and coalesce(data->>'cid', '') = coalesce(p_cid, '')
      and ((v_e <> '' and lower(data->>'email') = v_e) or (v_ph <> '' and public.digits8(data->>'phone') = v_ph))) then
    return 'dup';
  end if;
  if (select count(*) from public.items where kind = 'lead' and at > v_at - 60000) > 20 then raise exception 'too_many'; end if;
  v_id := 'ld' || (v_at % 100000000)::text || substr(md5(random()::text), 1, 3);
  insert into public.items (id, kind, sid, cid, data, at) values (v_id, 'lead', v_sid, nullif(p_cid, ''),
    jsonb_build_object('id', v_id, 'name', jsonb_build_array(v_n, v_n), 'phone', case when v_ph <> '' then '+968 ' || v_ph else '' end,
      'email', v_e, 'src', 'site', 'cid', coalesce(p_cid, ''), 'st', 'new', 'at', v_at, 'next', null,
      'notes', case when public.clip(p_note, 500) <> '' then jsonb_build_array(jsonb_build_object('id', v_id || 'n', 't', jsonb_build_array(public.clip(p_note, 500), public.clip(p_note, 500)), 'at', v_at, 'by', null)) else '[]'::jsonb end,
      'owner', null, 'why', null, 'sid', v_sid, 'live', true), v_at);
  perform public.note_add('lead', v_sid, 'مهتم جديد: ' || v_n, 'New lead: ' || v_n, 'leads');
  return 'ok';
end $$;

-- ---------- bundles: buy several courses at one price ----------
create or replace function public.bundle_buy(p_bid text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_sid text := public.my_sid(); v_b jsonb; v_n bigint; v_o jsonb; v_at bigint := public.now_ms(); v_c text; v_new int := 0; v_name text;
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  if not (select active from public.students where id = v_sid) then raise exception 'suspended'; end if;
  select b into v_b from public.content c, jsonb_array_elements(coalesce(c.data->'bundles', '[]'::jsonb)) b
    where c.id = 'm:admin' and b->>'id' = p_bid and coalesce((b->>'on')::boolean, false);
  if v_b is null then raise exception 'bundle_unavailable'; end if;
  for v_c in select jsonb_array_elements_text(v_b->'cids') loop
    if not exists (select 1 from public.content where id = 'c:' || v_c and data->>'status' = 'pub') then raise exception 'bundle_unavailable'; end if;
    if not exists (select 1 from public.enrollments where id = v_sid || '|' || v_c) then v_new := v_new + 1; end if;
  end loop;
  if v_new = 0 then raise exception 'already_enrolled'; end if;
  lock table public.orders in share row exclusive mode;
  select greatest(10000, coalesce(max((data->>'no')::bigint), 10000)) + 1 into v_n from public.orders;
  for v_c in select jsonb_array_elements_text(v_b->'cids') loop
    insert into public.enrollments (id, sid, cid, data) values (v_sid || '|' || v_c, v_sid, v_c,
      jsonb_build_object('sid', v_sid, 'cid', v_c, 'at', v_at, 'done', '{}'::jsonb, 'quiz', '{}'::jsonb,
        'last', v_at, 'live', true, 'by', 'bundle', 'bundle', p_bid))
    on conflict (id) do nothing;
    update public.items set data = data || jsonb_build_object('st', 'rec', 'recAt', v_at, 'orderNo', v_n), updated_at = now()
      where id = 'ct' || v_sid || '_' || v_c and data->>'st' = 'open';
  end loop;
  v_o := jsonb_build_object('no', v_n, 'sid', v_sid, 'cid', v_b->'cids'->>0, 'amt', (v_b->>'price')::numeric, 'disc', 0, 'coupon', '',
    'cur', 'OMR', 'paidCur', 'USD', 'st', 'paid', 'at', v_at, 'bundle', p_bid,
    'ref', 'AMW' || (100000000 + floor(random() * 900000000))::bigint, 'method', 'amwal', 'live', true);
  insert into public.orders (id, sid, data) values (v_n::text, v_sid, v_o);
  insert into public.events (sid, at, data) values (v_sid, v_at,
    jsonb_build_object('t', 'buy', 'sid', v_sid, 'cid', v_b->'cids'->>0, 'at', v_at, 'amt', (v_b->>'price')::numeric));
  select data->'name'->>0 into v_name from public.students where id = v_sid;
  perform public.note_add('order', v_sid, 'بيع باقة #' || v_n || ' إلى ' || v_name, 'Bundle sold #' || v_n || ' to ' || v_name, 'orders');
  return v_o;
end $$;

-- ---------- webinars: paid registration, link opens at the session time ----------
create or replace function public.web_buy(p_wid text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_sid text := public.my_sid(); v_w jsonb; v_n bigint; v_o jsonb; v_at bigint := public.now_ms(); v_id text; v_name text; v_cnt int;
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  if not (select active from public.students where id = v_sid) then raise exception 'suspended'; end if;
  select w into v_w from public.content c, jsonb_array_elements(coalesce(c.data->'webinars', '[]'::jsonb)) w
    where c.id = 'm:admin' and w->>'id' = p_wid and coalesce((w->>'on')::boolean, false);
  if v_w is null then raise exception 'webinar_unavailable'; end if;
  if (v_w->>'at')::bigint + coalesce((v_w->>'dur')::bigint, 60) * 60000 < v_at then raise exception 'webinar_over'; end if;
  v_id := 'wr' || v_sid || '_' || p_wid;
  if exists (select 1 from public.items where id = v_id) then raise exception 'already_registered'; end if;
  select count(*) into v_cnt from public.items where kind = 'wreg' and data->>'wid' = p_wid;
  if coalesce((v_w->>'seats')::int, 0) > 0 and v_cnt >= (v_w->>'seats')::int then raise exception 'webinar_full'; end if;
  v_n := null;
  if coalesce((v_w->>'price')::numeric, 0) > 0 then
    lock table public.orders in share row exclusive mode;
    select greatest(10000, coalesce(max((data->>'no')::bigint), 10000)) + 1 into v_n from public.orders;
    v_o := jsonb_build_object('no', v_n, 'sid', v_sid, 'cid', '', 'web', p_wid, 'amt', (v_w->>'price')::numeric, 'disc', 0, 'coupon', '',
      'cur', 'OMR', 'paidCur', 'USD', 'st', 'paid', 'at', v_at,
      'ref', 'AMW' || (100000000 + floor(random() * 900000000))::bigint, 'method', 'amwal', 'live', true);
    insert into public.orders (id, sid, data) values (v_n::text, v_sid, v_o);
    insert into public.events (sid, at, data) values (v_sid, v_at,
      jsonb_build_object('t', 'buy', 'sid', v_sid, 'cid', '', 'at', v_at, 'amt', (v_w->>'price')::numeric));
  end if;
  insert into public.items (id, kind, sid, cid, data, at) values (v_id, 'wreg', v_sid, null,
    jsonb_build_object('id', v_id, 'sid', v_sid, 'wid', p_wid, 'at', v_at, 'orderNo', v_n, 'live', true), v_at);
  select data->'name'->>0 into v_name from public.students where id = v_sid;
  perform public.note_add('order', v_sid, 'تسجيل في ندوة: ' || coalesce(v_w->'title'->>0, '') || ' من ' || v_name,
    'Webinar registration: ' || coalesce(v_w->'title'->>1, '') || ' by ' || v_name, 'webinars');
  return jsonb_build_object('id', v_id, 'no', v_n);
end $$;

-- the join link, only for registered students, from 15 minutes before until the end
create or replace function public.web_link(p_wid text) returns text
language plpgsql security definer set search_path = public as $$
declare v_sid text := public.my_sid(); v_w jsonb; v_at bigint := public.now_ms();
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from public.items where id = 'wr' || v_sid || '_' || p_wid) then raise exception 'not_registered'; end if;
  select w into v_w from public.content c, jsonb_array_elements(coalesce(c.data->'webinars', '[]'::jsonb)) w
    where c.id = 'm:admin' and w->>'id' = p_wid;
  if v_w is null then raise exception 'webinar_unavailable'; end if;
  if v_at < (v_w->>'at')::bigint - 15 * 60000 then raise exception 'too_early'; end if;
  if v_at > (v_w->>'at')::bigint + coalesce((v_w->>'dur')::bigint, 60) * 60000 then raise exception 'webinar_over'; end if;
  return coalesce(v_w->>'link', '');
end $$;

-- buying a course closes its abandoned checkout
create or replace function public.cart_close() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update public.items set data = data || jsonb_build_object('st', 'rec', 'recAt', public.now_ms()), updated_at = now()
    where id = 'ct' || new.sid || '_' || new.cid and data->>'st' = 'open';
  return new;
end $$;
drop trigger if exists cart_close on public.enrollments;
create trigger cart_close after insert on public.enrollments for each row execute function public.cart_close();

-- ---------- daily backups (kept inside the database for now) ----------
create table if not exists public.backups (
  id bigserial primary key,
  at timestamptz not null default now(),
  kind text not null default 'auto',
  size int not null default 0,
  data jsonb not null
);
alter table public.backups enable row level security;
drop policy if exists backups_admin on public.backups;
create policy backups_admin on public.backups for all using (public.is_admin()) with check (public.is_admin());
grant select, delete on public.backups to authenticated;
grant usage, select on sequence public.backups_id_seq to authenticated;

create or replace function public.backup_take(p_kind text default 'auto') returns bigint
language plpgsql security definer set search_path = public as $$
declare v jsonb; v_id bigint; v_keep int;
begin
  v := jsonb_build_object(
    'v', 1, 'at', public.now_ms(),
    'content', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.content t),
    'students', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.students t),
    'enrollments', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.enrollments t),
    'orders', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.orders t),
    'certs', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.certs t),
    'items', (select coalesce(jsonb_agg(to_jsonb(t)), '[]') from public.items t),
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

create or replace function public.backup_now() returns bigint
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  return public.backup_take('manual');
end $$;

create or replace function public.backup_list() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when public.is_admin() then coalesce((select jsonb_agg(jsonb_build_object('id', id, 'at', (extract(epoch from at) * 1000)::bigint, 'kind', kind, 'size', size) order by at desc) from public.backups), '[]'::jsonb) else '[]'::jsonb end
$$;

-- ---------- automatic progress reports to each student's notifications ----------
create or replace function public.rep_auto(p_force boolean default false) returns int
language plpgsql security definer set search_path = public as $$
declare v_r jsonb; v_now timestamptz := now() at time zone 'Asia/Muscat'; v_since bigint; v_n int := 0; s record; v_les int; v_tot int; v_pct int; v_m text;
begin
  select data->'rep' into v_r from public.content where id = 'm:admin';
  if v_r is null then return 0; end if;
  if not p_force then
    if not coalesce((v_r->>'auto')::boolean, false) then return 0; end if;
    if coalesce(v_r->>'freq', 'week') = 'month' then
      if extract(day from v_now) <> 1 then return 0; end if;
    elsif extract(dow from v_now)::int <> coalesce((v_r->>'day')::int, 4) then return 0; end if;
  end if;
  v_since := public.now_ms() - case when coalesce(v_r->>'freq', 'week') = 'month' then 30 else 7 end * 86400000::bigint;
  for s in select st.id, st.data from public.students st where st.active and exists (select 1 from public.enrollments e where e.sid = st.id) loop
    select coalesce(sum((select count(*) from jsonb_each_text(coalesce(e.data->'done', '{}'::jsonb)) d where d.value::bigint > v_since)), 0),
           coalesce(sum((select count(*) from jsonb_each_text(coalesce(e.data->'done', '{}'::jsonb)))), 0)
      into v_les, v_tot from public.enrollments e where e.sid = s.id;
    v_m := 'ib' || (public.now_ms() % 100000000)::text || substr(md5(random()::text || s.id), 1, 4);
    insert into public.items (id, kind, sid, data, at) values (v_m, 'inbox', s.id, jsonb_build_object('id', v_m,
      'text', jsonb_build_array(
        'تقريرك ' || case when v_r->>'freq' = 'month' then 'الشهري' else 'الأسبوعي' end || ' جاهز: أنهيت ' || v_les || ' دروس في هذه الفترة، و' || v_tot || ' دروس من البداية. افتح «دوراتي» لتكمل من حيث وقفت.',
        'Your ' || case when v_r->>'freq' = 'month' then 'monthly' else 'weekly' end || ' report: ' || v_les || ' lessons this period, ' || v_tot || ' in total. Open My courses to continue.'),
      'at', public.now_ms(), 'read', false, 'rep', true), public.now_ms());
    v_n := v_n + 1;
  end loop;
  return v_n;
end $$;
revoke execute on function public.rep_auto(boolean) from public, anon, authenticated;

-- every day at 23:59 Muscat time (19:59 UTC)
do $$
begin
  begin
    create extension if not exists pg_cron with schema pg_catalog;
  exception when others then raise notice 'pg_cron is not available here: %', sqlerrm; return;
  end;
  begin
    perform cron.unschedule('etq-daily-backup');
  exception when others then null;
  end;
  perform cron.schedule('etq-daily-backup', '59 19 * * *', 'select public.backup_take(''auto'')');
  begin perform cron.unschedule('etq-reports'); exception when others then null; end;
  perform cron.schedule('etq-reports', '0 5 * * *', 'select public.rep_auto(false)');
end $$;

-- ---------- permissions ----------
revoke execute on function public.item_add(text, text, jsonb), public.ticket_msg(text, text), public.inbox_read(),
  public.cart_touch(text), public.bundle_buy(text), public.web_buy(text), public.web_link(text), public.ping(),
  public.backup_now(), public.backup_list(), public.backup_take(text), public.note_add(text, text, text, text, text),
  public.cart_close() from public, anon;
grant execute on function public.item_add(text, text, jsonb), public.ticket_msg(text, text), public.inbox_read(),
  public.cart_touch(text), public.bundle_buy(text), public.web_buy(text), public.web_link(text), public.ping(),
  public.backup_now(), public.backup_list() to authenticated;
grant execute on function public.lead_add(text, text, text, text, text) to anon, authenticated;
grant execute on function public.clip(text, int) to anon, authenticated;

notify pgrst, 'reload schema';
