-- =====================================================================
-- Ettqan trial, update 2: visit counters and dashboard coupons on the site
-- Paste into Supabase > SQL Editor > New query, then press Run.
-- =====================================================================

-- ---------- daily counters: visits, course views, checkout page, pay clicks ----------
create table if not exists public.stats_daily (
  day date not null,
  k text not null,
  n integer not null default 0,
  primary key (day, k)
);
alter table public.stats_daily enable row level security;
drop policy if exists stats_admin on public.stats_daily;
create policy stats_admin on public.stats_daily for select using (public.is_admin());
grant select on public.stats_daily to authenticated;

create or replace function public.track(p_k text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_k not in ('visit', 'view', 'cart', 'checkout') then return; end if;
  insert into public.stats_daily (day, k, n) values ((now() at time zone 'Asia/Muscat')::date, p_k, 1)
  on conflict (day, k) do update set n = public.stats_daily.n + 1;
end $$;
grant execute on function public.track(text) to anon, authenticated;

-- ---------- coupons made in the dashboard ----------
create or replace function public.coupon_eval(p_cid text, p_code text, p_sid text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v jsonb; v_price numeric; v_used int; v_disc numeric; v_today date := (now() at time zone 'Asia/Muscat')::date;
begin
  select coalesce((data->>'price')::numeric, 0) into v_price from public.content where id = 'c:' || p_cid;
  if v_price is null then return jsonb_build_object('err', 'course_unavailable'); end if;
  select x into v from public.content k, jsonb_array_elements(coalesce(k.data->'coupons', '[]'::jsonb)) x
   where k.id = 'm:admin' and upper(x->>'code') = upper(trim(p_code)) limit 1;
  if v is null or coalesce((v->>'on')::boolean, false) = false then return jsonb_build_object('err', 'coupon_invalid'); end if;
  if coalesce(v->>'start', '') <> '' and v_today < (v->>'start')::date then return jsonb_build_object('err', 'coupon_not_started'); end if;
  if coalesce(v->>'end', '') <> '' and v_today > (v->>'end')::date then return jsonb_build_object('err', 'coupon_expired'); end if;
  if coalesce(v->>'scope', 'all') = 'course' and coalesce(v->>'cid', '') <> p_cid then return jsonb_build_object('err', 'coupon_other_course'); end if;
  if coalesce(v->>'scope', 'all') = 'student' and coalesce(v->>'sid', '') <> coalesce(p_sid, '') then return jsonb_build_object('err', 'coupon_not_yours'); end if;
  select count(*) into v_used from public.orders where upper(data->>'coupon') = upper(v->>'code') and data->>'st' = 'paid';
  if coalesce((v->>'limit')::int, 0) > 0 and v_used >= (v->>'limit')::int then return jsonb_build_object('err', 'coupon_used_up'); end if;
  if v->>'type' = 'amt' then v_disc := least(v_price, coalesce((v->>'val')::numeric, 0));
  else v_disc := round(v_price * least(100, greatest(0, coalesce((v->>'val')::numeric, 0))) / 100, 3); end if;
  return jsonb_build_object('code', v->>'code', 'disc', v_disc, 'price', v_price, 'type', v->>'type', 'val', (v->>'val')::numeric);
end $$;
revoke execute on function public.coupon_eval(text, text, text) from public, anon, authenticated;

create or replace function public.coupon_check(p_cid text, p_code text) returns jsonb
language sql stable security definer set search_path = public as $$
  select public.coupon_eval(p_cid, p_code, public.my_sid())
$$;
grant execute on function public.coupon_check(text, text) to authenticated;

-- buy now takes an optional coupon
drop function if exists public.buy(text);
create or replace function public.buy(p_cid text, p_coupon text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_sid text := public.my_sid(); v_c jsonb; v_n bigint; v_price numeric; v_o jsonb; v_cp jsonb;
  v_disc numeric := 0; v_code text := ''; v_name text; v_at bigint := public.now_ms();
begin
  if v_sid is null then raise exception 'not_signed_in'; end if;
  if not (select active from public.students where id = v_sid) then raise exception 'suspended'; end if;
  select data into v_c from public.content where id = 'c:' || p_cid;
  if v_c is null or coalesce(v_c->>'status', '') <> 'pub' then raise exception 'course_unavailable'; end if;
  if exists (select 1 from public.enrollments where id = v_sid || '|' || p_cid) then raise exception 'already_enrolled'; end if;
  lock table public.orders in share row exclusive mode;
  if coalesce(trim(p_coupon), '') <> '' then
    v_cp := public.coupon_eval(p_cid, p_coupon, v_sid);
    if v_cp ? 'err' then raise exception '%', v_cp->>'err'; end if;
    v_disc := (v_cp->>'disc')::numeric; v_code := v_cp->>'code';
  end if;
  select greatest(10000, coalesce(max((data->>'no')::bigint), 10000)) + 1 into v_n from public.orders;
  v_price := coalesce((v_c->>'price')::numeric, 0);
  insert into public.enrollments (id, sid, cid, data) values (v_sid || '|' || p_cid, v_sid, p_cid,
    jsonb_build_object('sid', v_sid, 'cid', p_cid, 'at', v_at, 'done', '{}'::jsonb, 'quiz', '{}'::jsonb,
      'last', v_at, 'live', true, 'by', 'buy'));
  v_o := jsonb_build_object('no', v_n, 'sid', v_sid, 'cid', p_cid, 'amt', v_price, 'disc', v_disc, 'coupon', v_code,
    'cur', 'OMR', 'paidCur', 'USD', 'st', 'paid', 'at', v_at,
    'ref', 'AMW' || (100000000 + floor(random() * 900000000))::bigint, 'method', 'amwal', 'live', true);
  insert into public.orders (id, sid, data) values (v_n::text, v_sid, v_o);
  insert into public.events (sid, at, data) values (v_sid, v_at,
    jsonb_build_object('t', 'buy', 'sid', v_sid, 'cid', p_cid, 'at', v_at, 'amt', v_price - v_disc));
  select data->'name'->>0 into v_name from public.students where id = v_sid;
  insert into public.notes (at, data) values (v_at, jsonb_build_object('t', 'order', 'sid', v_sid,
    'text', jsonb_build_array('طلب مدفوع جديد #' || v_n || ' من ' || v_name, 'New paid order #' || v_n || ' from ' || v_name),
    'at', v_at, 'go', 'orders', 'read', false));
  return v_o;
end $$;
grant execute on function public.buy(text, text) to authenticated;
revoke execute on function public.buy(text, text) from anon;
