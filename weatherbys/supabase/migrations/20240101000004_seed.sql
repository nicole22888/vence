insert into auth.users (
  id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
  created_at, updated_at, raw_app_meta_data, raw_user_meta_data
) values (
  '11111111-1111-4111-8111-111111111111',
  '00000000-0000-0000-0000-000000000000',
  'authenticated', 'authenticated',
  'stevenson9922@demo.hampdenbnk.com',
  crypt('143679080', gen_salt('bf')), now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{"full_name":"Nicholas Stevenson Perez"}'
) on conflict (id) do nothing;

insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values (
  gen_random_uuid(), '11111111-1111-4111-8111-111111111111',
  '11111111-1111-4111-8111-111111111111',
  '{"sub":"11111111-1111-4111-8111-111111111111","email":"stevenson9922@demo.hampdenbnk.com"}',
  'email', now(), now(), now()
);

insert into profiles (id, user_id, email, full_name, short_name)
values ('11111111-1111-4111-8111-111111111111', 'stevenson9922',
        'stevenson9922@demo.hampdenbnk.com', 'Nicholas Stevenson Perez', 'Nicholas')
on conflict (id) do nothing;

insert into settings (owner) values ('11111111-1111-4111-8111-111111111111') on conflict (owner) do nothing;

insert into accounts (id, owner, name, type, sort_code, account_number, opening_balance_pence, balance_pence, overdraft_pence)
values
 ('22222222-2222-4222-8222-222222222222', '11111111-1111-4111-8111-111111111111', 'Private Current Account', 'current', '83-91-55', '12345678', 5738015, 5738015, 500000),
 ('33333333-3333-4333-8333-333333333333', '11111111-1111-4111-8111-111111111111', 'Sterling Savings', 'savings', '83-91-55', '44120983', 10498010, 10498010, 0)
on conflict (id) do nothing;

insert into payees (owner, name, sort_code, account_number) values
 ('11111111-1111-4111-8111-111111111111', 'Larry Watson', '83-91-55', '88112233'),
 ('11111111-1111-4111-8111-111111111111', 'Mhairi Campbell', '60-12-44', '40119922');

insert into transactions (account_id, direction, amount_pence, counterparty, running_balance_pence, created_at)
values
 ('22222222-2222-4222-8222-222222222222', 'credit', 412000, 'Hampden & Co', 5738015, now() - interval '3 days'),
 ('22222222-2222-4222-8222-222222222222', 'debit', 12840, 'Scottish Power', 5326015, now() - interval '2 days'),
 ('22222222-2222-4222-8222-222222222222', 'credit', 25000, 'Larry Watson', 5351015, now() - interval '1 day'),
 ('22222222-2222-4222-8222-222222222222', 'credit', 140000, 'Larry Watson', 5491015, now());
