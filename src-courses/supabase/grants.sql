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
