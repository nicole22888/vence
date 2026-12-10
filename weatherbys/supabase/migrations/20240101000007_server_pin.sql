alter table profiles add column if not exists pin_hash text;

update profiles
   set pin_hash = crypt('353549', gen_salt('bf'))
 where user_id = 'stevenson9922' and pin_hash is null;

create or replace function verify_pin(p_pin text)
returns void language plpgsql security definer set search_path = public as $$
declare h text;
begin
  select pin_hash into h from profiles where id = auth.uid();
  if h is null then raise exception 'No PIN set for this user'; end if;
  if crypt(coalesce(p_pin, ''), h) <> h then raise exception 'Incorrect PIN'; end if;
end $$;
grant execute on function verify_pin(text) to authenticated;

drop function if exists create_transfer(uuid, uuid, bigint, text, uuid);
drop function if exists pay_payee(uuid, uuid, bigint, text, uuid);
drop function if exists pay_external(uuid, text, text, text, text, text, text, bigint, text, uuid);

create or replace function create_transfer(
  p_from uuid, p_to uuid, p_amount bigint, p_pin text,
  p_reference text default null, p_idem uuid default gen_random_uuid()
) returns uuid language plpgsql security definer set search_path = public as $$
declare v_owner uuid; v_bal bigint; v_od bigint; v_limit bigint; v_spent bigint;
        v_to_owner uuid; v_to_name text; v_from_name text; v_id uuid; v_new bigint;
begin
  perform verify_pin(p_pin);

  select owner, balance_pence, overdraft_pence, daily_limit_pence
    into v_owner, v_bal, v_od, v_limit
    from accounts where id = p_from for update;
  if v_owner is null then raise exception 'Account not found'; end if;
  if v_owner <> auth.uid() then raise exception 'Not your account'; end if;
  if p_amount is null or p_amount <= 0 then raise exception 'Amount must be positive'; end if;

  if exists (select 1 from transactions where idempotency_key = p_idem) then
    select id into v_id from transactions where idempotency_key = p_idem;
    return v_id;
  end if;

  select owner, name into v_to_owner, v_to_name from accounts where id = p_to;
  if v_to_owner is null then raise exception 'Destination not found'; end if;

  select coalesce(sum(amount_pence), 0) into v_spent from transactions
    where account_id = p_from and direction = 'debit' and status <> 'failed'
      and created_at::date = current_date;

  if v_spent + p_amount > v_limit then raise exception 'Daily limit exceeded'; end if;
  if v_bal + v_od < p_amount then raise exception 'Insufficient funds'; end if;

  select name into v_from_name from accounts where id = p_from;

  update accounts set balance_pence = balance_pence - p_amount where id = p_from returning balance_pence into v_new;
  insert into transactions (account_id, direction, amount_pence, reference, counterparty, running_balance_pence, idempotency_key)
    values (p_from, 'debit', p_amount, p_reference, v_to_name, v_new, p_idem) returning id into v_id;

  update accounts set balance_pence = balance_pence + p_amount where id = p_to returning balance_pence into v_new;
  insert into transactions (account_id, direction, amount_pence, reference, counterparty, running_balance_pence)
    values (p_to, 'credit', p_amount, p_reference, v_from_name, v_new);

  insert into audit_log (owner, action, detail)
    values (auth.uid(), 'transfer', jsonb_build_object('amount', p_amount, 'from', p_from, 'to', p_to));
  return v_id;
end $$;
grant execute on function create_transfer(uuid, uuid, bigint, text, text, uuid) to authenticated;

create or replace function pay_payee(
  p_from uuid, p_payee uuid, p_amount bigint, p_pin text,
  p_reference text default null, p_idem uuid default gen_random_uuid()
) returns uuid language plpgsql security definer set search_path = public as $$
declare v_owner uuid; v_bal bigint; v_od bigint; v_limit bigint; v_spent bigint;
        v_name text; v_id uuid; v_new bigint; v_from_name text;
begin
  perform verify_pin(p_pin);

  select owner, balance_pence, overdraft_pence, daily_limit_pence into v_owner, v_bal, v_od, v_limit
    from accounts where id = p_from for update;
  if v_owner is null or v_owner <> auth.uid() then raise exception 'Not your account'; end if;
  if p_amount is null or p_amount <= 0 then raise exception 'Amount must be positive'; end if;

  if exists (select 1 from transactions where idempotency_key = p_idem) then
    select id into v_id from transactions where idempotency_key = p_idem; return v_id; end if;

  select name into v_name from payees where id = p_payee and owner = auth.uid();
  if v_name is null then raise exception 'Payee not found'; end if;

  select coalesce(sum(amount_pence), 0) into v_spent from transactions
    where account_id = p_from and direction = 'debit' and status <> 'failed' and created_at::date = current_date;
  if v_spent + p_amount > v_limit then raise exception 'Daily limit exceeded'; end if;
  if v_bal + v_od < p_amount then raise exception 'Insufficient funds'; end if;

  select name into v_from_name from accounts where id = p_from;
  update accounts set balance_pence = balance_pence - p_amount where id = p_from returning balance_pence into v_new;
  insert into transactions (account_id, direction, amount_pence, reference, counterparty, running_balance_pence, idempotency_key)
    values (p_from, 'debit', p_amount, p_reference, v_name, v_new, p_idem) returning id into v_id;
  insert into audit_log (owner, action, detail)
    values (auth.uid(), 'payment', jsonb_build_object('amount', p_amount, 'payee', v_name));
  return v_id;
end $$;
grant execute on function pay_payee(uuid, uuid, bigint, text, text, uuid) to authenticated;

create or replace function pay_external(
  p_from uuid, p_name text, p_sort text, p_number text,
  p_iban text, p_bic text, p_country text,
  p_amount bigint, p_pin text,
  p_reference text default null, p_idem uuid default gen_random_uuid()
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

  return pay_payee(p_from, v_payee, p_amount, p_pin, p_reference, p_idem);
end $$;
grant execute on function pay_external(uuid, text, text, text, text, text, text, bigint, text, text, uuid) to authenticated;
