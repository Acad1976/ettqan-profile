-- update-3: course gifts reach the recipient's account
-- When the recipient signs in (or signs up) with the gift email, the course opens for them
-- and the site shows a welcome card with the giver's name and message.

create or replace function public.gift_inbox() returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_sid text := public.my_sid(); s public.students; v_adm jsonb; g jsonb; v_c jsonb;
  v_out jsonb := '[]'::jsonb; v_seen jsonb; v_from text; v_eid text; v_at bigint := public.now_ms();
  v_today date := (now() at time zone 'Asia/Muscat')::date; v_days int; v_send date;
begin
  if v_sid is null then return '[]'::jsonb; end if;
  select * into s from public.students where id = v_sid;
  if not s.active then return '[]'::jsonb; end if;
  select data into v_adm from public.content where id = 'm:admin';
  if v_adm is null or jsonb_typeof(v_adm->'gifts') <> 'array' then return '[]'::jsonb; end if;
  v_seen := coalesce(s.data->'giftSeen', '[]'::jsonb);
  v_days := coalesce(nullif(v_adm->'settings'->'gift'->>'days', '')::int, 90);
  for g in select x from jsonb_array_elements(v_adm->'gifts') x
    where lower(coalesce(x->'to'->>'email', '')) = lower(s.email) and x->>'st' in ('sent', 'red') loop
    begin v_send := nullif(g->>'send', '')::date; exception when others then v_send := null; end;
    if v_send is not null and v_send > v_today then continue; end if;
    if g->>'st' = 'red' and coalesce(g->>'redSid', v_sid) <> v_sid then continue; end if;
    v_eid := v_sid || '|' || (g->>'cid');
    if g->>'st' = 'sent' and not exists (select 1 from public.enrollments where id = v_eid) then
      if v_send is not null and v_send + v_days < v_today then continue; end if;   -- expired
      select data into v_c from public.content where id = 'c:' || (g->>'cid');
      if v_c is null then continue; end if;
      insert into public.enrollments (id, sid, cid, data) values (v_eid, v_sid, g->>'cid',
        jsonb_build_object('sid', v_sid, 'cid', g->>'cid', 'at', v_at, 'done', '{}'::jsonb, 'quiz', '{}'::jsonb,
          'last', v_at, 'live', true, 'by', 'gift', 'gift', g->>'id'));
      insert into public.events (sid, at, data) values (v_sid, v_at,
        jsonb_build_object('t', 'enroll', 'sid', v_sid, 'cid', g->>'cid', 'at', v_at, 'amt', 0));
      insert into public.notes (at, data) values (v_at, jsonb_build_object('t', 'gift', 'sid', v_sid,
        'text', jsonb_build_array('فُعّل الإهداء ' || coalesce(g->>'code', '') || ' تلقائياً عند دخول ' || coalesce(s.data->'name'->>0, s.email),
                                  'Gift ' || coalesce(g->>'code', '') || ' redeemed when ' || coalesce(s.data->'name'->>1, s.email) || ' signed in'),
        'at', v_at, 'go', 'gifts', 'read', false));
    elsif g->>'st' = 'sent' and not exists (select 1 from public.enrollments where id = v_eid and data->>'gift' = g->>'id') then
      continue;   -- the course was opened another way (bought, or by a different gift)
    elsif g->>'st' = 'red' and not exists (select 1 from public.enrollments where id = v_eid) then
      continue;
    end if;
    if v_seen ? (g->>'id') then continue; end if;
    select data->'name'->>0 into v_from from public.students where id = g->>'from';
    v_out := v_out || jsonb_build_array(jsonb_build_object(
      'id', g->>'id', 'cid', g->>'cid', 'code', g->>'code',
      'from', case when coalesce((g->>'amt')::numeric, 0) = 0 then '' else coalesce(v_from, '') end,
      'to', coalesce(g->'to'->'name'->>0, ''), 'msg', coalesce(g->'msg'->>0, '')));
  end loop;
  return v_out;
end $$;

create or replace function public.gift_seen(p_id text) returns void
language sql security definer set search_path = public as $$
  update public.students
  set data = data || jsonb_build_object('giftSeen', coalesce(data->'giftSeen', '[]'::jsonb) || to_jsonb(p_id))
  where id = public.my_sid() and not (coalesce(data->'giftSeen', '[]'::jsonb) ? p_id)
$$;

revoke execute on function public.gift_inbox() from public, anon;
revoke execute on function public.gift_seen(text) from public, anon;
grant execute on function public.gift_inbox() to authenticated;
grant execute on function public.gift_seen(text) to authenticated;
notify pgrst, 'reload schema';
