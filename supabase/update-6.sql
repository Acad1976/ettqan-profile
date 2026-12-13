-- Ettqan platform, update 6: security hardening found in the stress test
-- 1) Students can only change their own name, phone, photo and study plan.
-- 2) Students can only change lesson progress in their enrollments (not quiz
--    scores, access extensions or completion).
-- 3) Quiz answers stay on the server: quizzes are graded by the server,
--    and a certificate needs every quiz passed.
-- 4) Lesson videos are only given to enrolled students whose access is valid.
-- 5) Course access duration is enforced.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

-- ---------- students: whitelist what a student may edit ----------
create or replace function public.students_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_new jsonb := coalesce(new.data, '{}'::jsonb); v_n jsonb;
begin
  if tg_op = 'UPDATE' and auth.uid() is not null and not public.is_admin() then
    new.id := old.id; new.auth_id := old.auth_id; new.email := old.email; new.active := old.active;
    if current_setting('etq.ping', true) is distinct from '1' then new.seen := old.seen; new.doing := old.doing; end if;
    if current_setting('etq.srv', true) is distinct from '1' then
      -- only these keys come from the student
      v_new := coalesce(old.data, '{}'::jsonb) - 'pic'
        || jsonb_strip_nulls(jsonb_build_object(
             'name', v_new->'name', 'phone', v_new->'phone', 'plan', v_new->'plan', 'pic', v_new->'pic'));
      if v_new->'name' is null then v_new := v_new || jsonb_build_object('name', old.data->'name'); end if;
      if jsonb_typeof(v_new->'plan') is distinct from 'object' or length((v_new->'plan')::text) > 8000 then
        v_new := v_new || jsonb_build_object('plan', coalesce(old.data->'plan', '{}'::jsonb));
      end if;
      if v_new ? 'pic' and (jsonb_typeof(v_new->'pic') <> 'string' or v_new->>'pic' !~ '^data:image/(png|jpe?g|webp);base64,'
          or length(v_new->>'pic') > 300000) then
        v_new := v_new - 'pic';
      end if;
    end if;
  end if;
  -- clean the name and phone for everyone (sign-up included)
  if jsonb_typeof(v_new->'name') = 'array' then
    v_n := jsonb_build_array(public.clip(v_new->'name'->>0, 80), public.clip(coalesce(v_new->'name'->>1, v_new->'name'->>0), 80));
  elsif jsonb_typeof(v_new->'name') = 'string' then
    v_n := jsonb_build_array(public.clip(v_new->>'name', 80), public.clip(v_new->>'name', 80));
  end if;
  if v_n is not null then v_new := v_new || jsonb_build_object('name', v_n); end if;
  if v_new ? 'phone' then v_new := v_new || jsonb_build_object('phone', public.clip(v_new->>'phone', 20)); end if;
  new.data := v_new - 'pw' || jsonb_build_object('id', new.id, 'email', new.email, 'active', new.active);
  if tg_op = 'UPDATE' and new.data = old.data and (new.seen <> old.seen or new.doing <> old.doing) then
    new.updated_at := old.updated_at;
  else
    new.updated_at := now();
  end if;
  return new;
end $$;

-- ---------- enrollments: a student only records lesson progress ----------
create or replace function public.enrollments_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_done jsonb;
begin
  if auth.uid() is not null and not public.is_admin() and current_setting('etq.srv', true) is distinct from '1' then
    new.id := old.id; new.sid := old.sid; new.cid := old.cid;
    v_done := case when jsonb_typeof(new.data->'done') = 'object' and length((new.data->'done')::text) < 60000
                   then new.data->'done' else old.data->'done' end;
    new.data := coalesce(old.data, '{}'::jsonb)
      || jsonb_strip_nulls(jsonb_build_object('done', v_done,
           'last', case when jsonb_typeof(new.data->'last') = 'number' then new.data->'last' else old.data->'last' end));
  end if;
  new.updated_at := now();
  return new;
end $$;

-- the profile call sets lastLogin, the gift card marks a gift as seen: both are server writes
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
    perform set_config('etq.srv', '1', true);
    update public.students set data = data || jsonb_build_object('lastLogin', v_at) where id = s.id;
    perform set_config('etq.srv', '', true);
    insert into public.events (sid, at, data) values (s.id, v_at,
      jsonb_build_object('t', 'login', 'sid', s.id, 'cid', '', 'at', v_at, 'amt', 0));
    select * into s from public.students where id = s.id;
  end if;
  return jsonb_build_object('id', s.id, 'email', s.email, 'active', s.active, 'data', s.data, 'admin', public.is_admin());
end $$;

create or replace function public.gift_seen(p_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform set_config('etq.srv', '1', true);
  update public.students
  set data = data || jsonb_build_object('giftSeen', coalesce(data->'giftSeen', '[]'::jsonb) || to_jsonb(public.clip(p_id, 40)))
  where id = public.my_sid() and not (coalesce(data->'giftSeen', '[]'::jsonb) ? p_id);
  perform set_config('etq.srv', '', true);
end $$;

-- ---------- access: is this enrollment open now? ----------
create or replace function public.acc_ok(p_sid text, p_cid text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare e jsonb; v_months int; v_at bigint;
begin
  select data into e from public.enrollments where id = p_sid || '|' || p_cid;
  if e is null then return false; end if;
  if (e->>'on') = 'false' then return false; end if;
  select case when data->>'access' ~ '^[0-9]{1,4}$' then (data->>'access')::int end into v_months from public.content where id = 'c:' || p_cid;
  if coalesce(v_months, 0) <= 0 then return true; end if;
  -- no start date recorded: never lock the student out by mistake
  if coalesce(e->>'at', '') !~ '^[0-9]{10,15}$' then return true; end if;
  v_at := (e->>'at')::bigint;
  return now() < to_timestamp(v_at / 1000.0) + make_interval(months => v_months + case when e->>'ext' ~ '^-?[0-9]{1,4}$' then (e->>'ext')::int else 0 end);
end $$;

-- ---------- quizzes are graded on the server ----------
create or replace function public.quiz_submit(p_cid text, p_qid text, p_ans jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_sid text := public.my_sid(); v_q jsonb; v_item text; v_n int := 0; v_total int; v_sc int; v_pass int;
  v_old jsonb; v_best int; v_at bigint := public.now_ms(); v_keys jsonb := '[]'::jsonb; i int;
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  if not public.acc_ok(v_sid, p_cid) then raise exception 'no_access'; end if;
  select it->>'id' into v_item from public.content c, jsonb_array_elements(coalesce(c.data->'chapters', '[]')) ch,
    jsonb_array_elements(coalesce(ch->'items', '[]')) it
    where c.id = 'c:' || p_cid and it->>'quiz' = p_qid limit 1;
  if v_item is null then raise exception 'quiz_not_in_course'; end if;
  select q into v_q from public.content c, jsonb_array_elements(c.data) q where c.id = 'm:quizzes' and q->>'id' = p_qid;
  if v_q is null then raise exception 'quiz_missing'; end if;
  if (select count(*) from public.events where sid = v_sid and at > v_at - 3600000 and data->>'t' in ('quiz','quizf')) >= 40 then
    raise exception 'too_many';
  end if;
  v_total := jsonb_array_length(coalesce(v_q->'qs', '[]'));
  if v_total = 0 then raise exception 'quiz_missing'; end if;
  for i in 0 .. v_total - 1 loop
    v_keys := v_keys || to_jsonb(coalesce((v_q->'qs'->i->>'a')::int, 0));
    if jsonb_typeof(p_ans) = 'array' and (p_ans->>i) is not null and (p_ans->>i) ~ '^\d+$'
       and (p_ans->>i)::int = coalesce((v_q->'qs'->i->>'a')::int, -1) then v_n := v_n + 1; end if;
  end loop;
  v_sc := round(v_n * 100.0 / v_total);
  v_pass := coalesce(nullif(v_q->>'pass', '')::int, 70);
  select data->'quiz'->v_item into v_old from public.enrollments where id = v_sid || '|' || p_cid;
  v_best := greatest(v_sc, coalesce((v_old->>'best')::int, 0));
  perform set_config('etq.srv', '1', true);
  update public.enrollments set data = data || jsonb_build_object('quiz',
      coalesce(data->'quiz', '{}'::jsonb) || jsonb_build_object(v_item, jsonb_build_object(
        'best', v_best, 'tries', coalesce((v_old->>'tries')::int, 0) + 1, 'passed', v_best >= v_pass, 'last', v_sc, 'at', v_at)))
    || case when v_sc >= v_pass then jsonb_build_object('done', coalesce(data->'done', '{}'::jsonb) || jsonb_build_object(v_item, v_at)) else '{}'::jsonb end
    where id = v_sid || '|' || p_cid;
  perform set_config('etq.srv', '', true);
  insert into public.events (sid, at, data) values (v_sid, v_at,
    jsonb_build_object('t', case when v_sc >= v_pass then 'quiz' else 'quizf' end, 'sid', v_sid, 'cid', p_cid, 'at', v_at, 'amt', 0));
  return jsonb_build_object('n', v_n, 'total', v_total, 'sc', v_sc, 'pass', v_pass, 'passed', v_sc >= v_pass, 'best', v_best, 'a', v_keys, 'item', v_item);
end $$;

-- a quiz counts for the certificate only when the site can actually show it
-- (it exists and every question has at least two options)
create or replace function public.quiz_ready(p_qid text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((
    select jsonb_typeof(q->'qs') = 'array' and jsonb_array_length(q->'qs') > 0
       and not exists (select 1 from jsonb_array_elements(q->'qs') x
                       where jsonb_typeof(x->'o') is distinct from 'array' or jsonb_array_length(x->'o') < 2)
      from public.content c, jsonb_array_elements(case when jsonb_typeof(c.data) = 'array' then c.data else '[]'::jsonb end) q
     where c.id = 'm:quizzes' and q->>'id' = p_qid limit 1), false);
$$;
revoke all on function public.quiz_ready(text) from public, anon;

-- ---------- certificate: all lessons done and every quiz passed on the server ----------
create or replace function public.issue_cert(p_cid text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_sid text := public.my_sid(); v_e jsonb; v_c jsonb; v_total int; v_done int; v_qbad int; v_no text;
  v_seq int; v_x jsonb; v_at bigint := public.now_ms();
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  select data into v_e from public.enrollments where id = v_sid || '|' || p_cid;
  if v_e is null then raise exception 'not_enrolled'; end if;
  select data into v_x from public.certs where sid = v_sid and cid = p_cid limit 1;
  if v_x is not null then return v_x; end if;
  if (v_e->>'on') = 'false' then raise exception 'no_access'; end if;
  select data into v_c from public.content where id = 'c:' || p_cid;
  select count(*), count(*) filter (where coalesce(v_e->'done', '{}'::jsonb) ? (it->>'id')),
         count(*) filter (where it->>'type' = 'quiz' and coalesce(it->>'quiz', '') <> ''
                          and public.quiz_ready(it->>'quiz')
                          and coalesce((v_e->'quiz'->(it->>'id')->>'passed')::boolean, false) is not true)
    into v_total, v_done, v_qbad
    from jsonb_array_elements(coalesce(v_c->'chapters', '[]'::jsonb)) ch,
         jsonb_array_elements(coalesce(ch->'items', '[]'::jsonb)) it
    where coalesce((ch->>'hidden')::boolean, false) = false and coalesce((it->>'hidden')::boolean, false) = false;
  if v_total = 0 or v_done < v_total then raise exception 'not_complete'; end if;
  if v_qbad > 0 then raise exception 'quiz_not_passed'; end if;
  lock table public.certs in share row exclusive mode;
  select coalesce(max(nullif(substring(id from '(\d+)$'), '')::int), 400) + 1 into v_seq from public.certs;
  v_no := 'ETQ-' || to_char(now(), 'YY') || '-' || lpad(v_seq::text, 4, '0');
  v_x := jsonb_build_object('no', v_no, 'sid', v_sid, 'cid', p_cid, 'at', v_at, 'score', 100, 'st', 'issued', 'auto', true);
  insert into public.certs (id, sid, cid, data) values (v_no, v_sid, p_cid, v_x);
  perform set_config('etq.srv', '1', true);
  update public.enrollments set data = data || jsonb_build_object('completed', v_at) where id = v_sid || '|' || p_cid;
  perform set_config('etq.srv', '', true);
  insert into public.events (sid, at, data) values (v_sid, v_at,
    jsonb_build_object('t', 'cert', 'sid', v_sid, 'cid', p_cid, 'at', v_at, 'amt', 0));
  return v_x;
end $$;

-- ---------- lesson videos: only for students with valid access ----------
-- the dashboard keeps them in a private row 'cm:<course id>' = { item id: video }
create or replace function public.lesson_media(p_cid text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_sid text := public.my_sid(); v_m jsonb; v_prev jsonb;
begin
  select coalesce(data, '{}'::jsonb) into v_m from public.content where id = 'cm:' || p_cid;
  v_m := coalesce(v_m, '{}'::jsonb);
  if public.is_admin() or (v_sid is not null and public.acc_ok(v_sid, p_cid)) then return v_m; end if;
  -- free preview lessons for everyone
  select coalesce(jsonb_object_agg(it->>'id', v_m->(it->>'id')), '{}'::jsonb) into v_prev
    from public.content c, jsonb_array_elements(coalesce(c.data->'chapters', '[]')) ch, jsonb_array_elements(coalesce(ch->'items', '[]')) it
    where c.id = 'c:' || p_cid and coalesce((it->>'preview')::boolean, false) and v_m ? (it->>'id');
  return v_prev;
end $$;

-- a student's own access status (for the site to show "access ended")
create or replace function public.my_access() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_object_agg(cid, public.acc_ok(sid, cid)), '{}'::jsonb)
  from public.enrollments where sid = public.my_sid()
$$;

-- events a student writes: small and only their own progress types
drop policy if exists events_self on public.events;
create policy events_self on public.events for insert
  with check (sid = public.my_sid() and data->>'t' in ('lesson') and length(data::text) < 400);

revoke execute on function public.quiz_submit(text, text, jsonb), public.my_access(), public.acc_ok(text, text) from public, anon;
grant execute on function public.quiz_submit(text, text, jsonb), public.my_access() to authenticated;
grant execute on function public.lesson_media(text) to anon, authenticated;

notify pgrst, 'reload schema';
