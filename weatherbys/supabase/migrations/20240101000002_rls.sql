alter table profiles enable row level security;
alter table accounts enable row level security;
alter table payees enable row level security;
alter table transactions enable row level security;
alter table standing_orders enable row level security;
alter table messages enable row level security;
alter table settings enable row level security;
alter table devices enable row level security;
alter table audit_log enable row level security;

create policy "own profile" on profiles for select using (id = auth.uid());
create policy "update own profile" on profiles for update using (id = auth.uid());

create policy "own accounts" on accounts for select using (owner = auth.uid());

create policy "own payees" on payees for all using (owner = auth.uid()) with check (owner = auth.uid());

create policy "own transactions" on transactions for select
  using (exists (select 1 from accounts a where a.id = account_id and a.owner = auth.uid()));

create policy "own standing orders" on standing_orders for all using (owner = auth.uid()) with check (owner = auth.uid());

create policy "own messages" on messages for all using (owner = auth.uid()) with check (owner = auth.uid());

create policy "own settings" on settings for all using (owner = auth.uid()) with check (owner = auth.uid());

create policy "own devices" on devices for all using (owner = auth.uid()) with check (owner = auth.uid());

create policy "read own audit" on audit_log for select using (owner = auth.uid());
