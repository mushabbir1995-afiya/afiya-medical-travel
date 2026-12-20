create table users (
  id text primary key,
  email text not null unique,
  password_hash text not null,
  full_name text not null,
  created_at timestamptz not null default now()
);

create table sessions (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index sessions_user_id_idx on sessions(user_id);
create index sessions_expires_at_idx on sessions(expires_at);

create table quote_requests (
  id text primary key,
  reference text not null unique,
  user_id text references users(id) on delete set null,
  full_name text not null,
  country text not null,
  email text not null,
  phone text not null,
  specialty text not null,
  procedure text,
  timeframe text not null,
  medical_summary text not null,
  status text not null default 'Received'
    check (status in ('Received', 'Under Medical Review', 'Estimate Ready')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index quote_requests_user_id_idx on quote_requests(user_id);
create index quote_requests_email_idx on quote_requests(email);

create table quote_notes (
  id text primary key,
  quote_id text not null references quote_requests(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create index quote_notes_quote_id_idx on quote_notes(quote_id);
