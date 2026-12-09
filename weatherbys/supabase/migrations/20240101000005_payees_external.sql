alter table payees
  add column if not exists iban text,
  add column if not exists bic text,
  add column if not exists country text,
  alter column sort_code drop not null,
  alter column account_number drop not null;

delete from payees p
 using payees q
 where p.owner = q.owner
   and coalesce(p.sort_code, '') = coalesce(q.sort_code, '')
   and coalesce(p.account_number, '') = coalesce(q.account_number, '')
   and coalesce(p.iban, '') = coalesce(q.iban, '')
   and p.created_at > q.created_at;

alter table payees
  add constraint payees_identity unique nulls not distinct (owner, sort_code, account_number, iban);

create or replace function pay_external(
  p_from uuid, p_name text, p_sort text, p_number text,
  p_iban text, p_bic text, p_country text,
  p_amount bigint, p_reference text default null, p_idem uuid default gen_random_uuid()
) returns uuid language plpgsql security definer set search_path = public as $$
declare v_payee uuid;
begin
  if coalesce(trim(p_name), '') = '' then raise exception 'Payee name required'; end if;
  if coalesce(trim(p_sort), '') = '' and coalesce(trim(p_iban), '') = '' then
    raise exception 'Sort code or IBAN required';
  end if;

  insert into payees (owner, name, sort_code, account_number, iban, bic, country)
  values (auth.uid(), trim(p_name), nullif(trim(p_sort), ''), nullif(trim(p_number), ''),
          nullif(trim(p_iban), ''), nullif(trim(p_bic), ''), nullif(trim(p_country), ''))
  on conflict (owner, sort_code, account_number, iban)
  do update set name = excluded.name, bic = coalesce(excluded.bic, payees.bic),
                country = coalesce(excluded.country, payees.country)
  returning id into v_payee;

  return pay_payee(p_from, v_payee, p_amount, p_reference, p_idem);
end $$;
grant execute on function pay_external(uuid, text, text, text, text, text, text, bigint, text, uuid) to authenticated;
