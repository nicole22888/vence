create or replace function verify_pin(p_pin text)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare h text;
begin
  select pin_hash into h from profiles where id = auth.uid();
  if h is null then raise exception 'No PIN set for this user'; end if;
  if extensions.crypt(coalesce(p_pin, ''), h) <> h then raise exception 'Incorrect PIN'; end if;
end $$;
grant execute on function verify_pin(text) to authenticated;
