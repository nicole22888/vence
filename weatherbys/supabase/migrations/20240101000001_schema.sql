create extension if not exists pgcrypto;

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  user_id text unique not null,
  email text unique not null,
  full_name text not null,
  short_name text,
  created_at timestamptz not null default now()
);

create table accounts (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references profiles(id) on delete cascade,
  name text not null,
  type text not null check (type in ('current','savings','currency')),
  currency char(3) not null default 'GBP',
  sort_code text,
  account_number text,
  opening_balance_pence bigint not null default 0,
  balance_pence bigint not null default 0,
  overdraft_pence bigint not null default 0,
  daily_limit_pence bigint not null default 500000,
  created_at timestamptz not null default now()
);

create table payees (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references profiles(id) on delete cascade,
  name text not null,
  sort_code text not null,
  account_number text not null,
  created_at timestamptz not null default now()
);

create table transactions (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  direction text not null check (direction in ('debit','credit')),
  amount_pence bigint not null check (amount_pence > 0),
  reference text,
  counterparty text,
  status text not null default 'posted' check (status in ('pending','posted','failed')),
  running_balance_pence bigint,
  idempotency_key uuid unique,
  created_at timestamptz not null default now()
);

create table standing_orders (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references profiles(id) on delete cascade,
  from_account uuid not null references accounts(id) on delete cascade,
  payee uuid not null references payees(id) on delete cascade,
  amount_pence bigint not null check (amount_pence > 0),
  reference text,
  frequency text not null check (frequency in ('weekly','monthly')),
  next_date date not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references profiles(id) on delete cascade,
  subject text not null,
  body text not null,
  direction text not null default 'out' check (direction in ('in','out')),
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table settings (
  owner uuid primary key references profiles(id) on delete cascade,
  widgets jsonb not null default '{"total":true,"quick":true,"accounts":true,"recent":true,"banker":true}',
  notify jsonb not null default '{"received":true,"abroad":true,"low":false,"news":false}',
  paperless boolean not null default true
);

create table devices (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references profiles(id) on delete cascade,
  label text not null,
  location text,
  last_seen timestamptz not null default now(),
  current boolean not null default false
);

create table audit_log (
  id bigserial primary key,
  owner uuid references profiles(id) on delete cascade,
  action text not null,
  detail jsonb,
  created_at timestamptz not null default now()
);

create index on transactions (account_id, created_at desc);
create index on accounts (owner);
