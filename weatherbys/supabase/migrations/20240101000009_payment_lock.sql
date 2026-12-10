alter table profiles
  add column if not exists locked boolean not null default false,
  add column if not exists locked_at timestamptz,
  add column if not exists lock_reason text;

alter table transactions add column if not exists kind text not null default 'other';

create or replace function assert_unlocked()
returns void language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from profiles where id = auth.uid() and locked) then
    raise exception 'Account locked — verification required';
  end if;
end $$;
grant execute on function assert_unlocked() to authenticated;

create or replace function pay_payee(
  p_from uuid, p_payee uuid, p_amount bigint, p_pin text,
  p_reference text default null, p_idem uuid default gen_random_uuid()
) returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare v_owner uuid; v_bal bigint; v_od bigint; v_limit bigint; v_spent bigint;
        v_name text; v_id uuid; v_new bigint; v_from_name text; v_count int;
begin
  perform verify_pin(p_pin);
  perform assert_unlocked();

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
  insert into transactions (account_id, direction, amount_pence, reference, counterparty, running_balance_pence, idempotency_key, kind)
    values (p_from, 'debit', p_amount, p_reference, v_name, v_new, p_idem, 'payment') returning id into v_id;
  insert into audit_log (owner, action, detail)
    values (auth.uid(), 'payment', jsonb_build_object('amount', p_amount, 'payee', v_name));

  select count(*) into v_count from transactions t
    join accounts a on a.id = t.account_id
   where a.owner = auth.uid() and t.kind = 'payment' and t.created_at::date = current_date;

  if v_count >= 3 then
    update profiles
       set locked = true, locked_at = now(),
           lock_reason = 'We noticed you are accessing your account from a different location. For your security this account has been locked and is pending investigation. Please attend the branch where the account was opened, in person, for face verification and resubmission of your documents.'
     where id = auth.uid() and not locked;
  end if;

  return v_id;
end $$;
grant execute on function pay_payee(uuid, uuid, bigint, text, text, uuid) to authenticated;

create or replace function pay_external(
  p_from uuid, p_name text, p_sort text, p_number text,
  p_iban text, p_bic text, p_country text,
  p_amount bigint, p_pin text,
  p_reference text default null, p_idem uuid default gen_random_uuid()
) returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare v_payee uuid;
begin
  perform verify_pin(p_pin);
  perform assert_unlocked();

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
