-- Only signed-in users may ask whether they are an admin
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
