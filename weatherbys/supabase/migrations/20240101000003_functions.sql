create or replace function resolve_user_id(p_user_id text)
returns text language sql security definer set search_path = public as $$
  select email from profiles where lower(user_id) = lower(trim(p_user_id));
$$;
grant execute on function resolve_user_id(text) to anon, authenticated;

create or replace function create_transfer(
  p_from uuid, p_to uuid, p_amount bigint, p_reference text default null, p_idem uuid default gen_random_uuid()
) returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_owner uuid; v_bal bigint; v_od bigint; v_limit bigint; v_spent bigint;
  v_to_owner uuid; v_to_name text; v_from_name text; v_id uuid; v_new bigint;
begin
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

  select coalesce(sum(amount_pence), 0) into v_spent
    from transactions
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

  insert into audit_log (owner, action, detail) values (auth.uid(), 'transfer', jsonb_build_object('amount', p_amount, 'from', p_from, 'to', p_to));
  return v_id;
end $$;
grant execute on function create_transfer(uuid, uuid, bigint, text, uuid) to authenticated;

create or replace function pay_payee(
  p_from uuid, p_payee uuid, p_amount bigint, p_reference text default null, p_idem uuid default gen_random_uuid()
) returns uuid language plpgsql security definer set search_path = public as $$
declare v_owner uuid; v_bal bigint; v_od bigint; v_limit bigint; v_spent bigint;
        v_payee_owner uuid; v_name text; v_id uuid; v_new bigint; v_from_name text;
begin
  select owner, balance_pence, overdraft_pence, daily_limit_pence into v_owner, v_bal, v_od, v_limit
    from accounts where id = p_from for update;
  if v_owner is null or v_owner <> auth.uid() then raise exception 'Not your account'; end if;
  if p_amount is null or p_amount <= 0 then raise exception 'Amount must be positive'; end if;
  if exists (select 1 from transactions where idempotency_key = p_idem) then
    select id into v_id from transactions where idempotency_key = p_idem; return v_id; end if;

  select owner, name into v_payee_owner, v_name from payees where id = p_payee and owner = auth.uid();
  if v_name is null then raise exception 'Payee not found'; end if;

  select coalesce(sum(amount_pence),0) into v_spent from transactions
    where account_id = p_from and direction = 'debit' and status <> 'failed' and created_at::date = current_date;
  if v_spent + p_amount > v_limit then raise exception 'Daily limit exceeded'; end if;
  if v_bal + v_od < p_amount then raise exception 'Insufficient funds'; end if;

  select name into v_from_name from accounts where id = p_from;
  update accounts set balance_pence = balance_pence - p_amount where id = p_from returning balance_pence into v_new;
  insert into transactions (account_id, direction, amount_pence, reference, counterparty, running_balance_pence, idempotency_key)
    values (p_from, 'debit', p_amount, p_reference, v_name, v_new, p_idem) returning id into v_id;
  insert into audit_log (owner, action, detail) values (auth.uid(), 'payment', jsonb_build_object('amount', p_amount, 'payee', v_name));
  return v_id;
end $$;
grant execute on function pay_payee(uuid, uuid, bigint, text, uuid) to authenticated;

create or replace function process_due_orders()
returns int language plpgsql security definer set search_path = public as $$
declare r record; n int := 0;
begin
  for r in select * from standing_orders
           where owner = auth.uid() and active and next_date <= current_date
  loop
    begin
      perform pay_payee(r.from_account, r.payee, r.amount_pence, r.reference);
      update standing_orders set next_date = case r.frequency
        when 'weekly' then next_date + 7 else next_date + interval '1 month' end
        where id = r.id;
      n := n + 1;
    exception when others then null;
    end;
  end loop;
  return n;
end $$;
grant execute on function process_due_orders() to authenticated;
