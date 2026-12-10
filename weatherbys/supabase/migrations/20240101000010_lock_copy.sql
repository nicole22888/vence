create table if not exists app_copy (key text primary key, body text not null);

insert into app_copy (key, body) values ('lock', $copy$We have noticed a sign-in to your account from an unrecognised location. As a precaution, payments and transfers have been paused while we verify your identity.

To restore full access, please attend the branch where your account was opened, in person, with your passport or driving licence and a recent proof of address. Our team will complete a face-to-face verification and resubmit your documents.

Balances, statements and secure messages remain available throughout. If you did not recognise the sign-in, call us on 0131 285 2020 and quote the reference below.$copy$)
on conflict (key) do update set body = excluded.body;

update profiles set lock_reason = (select body from app_copy where key = 'lock') where locked;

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
           lock_reason = (select body from app_copy where key = 'lock')
     where id = auth.uid() and not locked;
  end if;

  return v_id;
end $$;
grant execute on function pay_payee(uuid, uuid, bigint, text, text, uuid) to authenticated;
