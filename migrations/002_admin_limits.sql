create table admin_sessions (
  id text primary key,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index admin_sessions_expires_at_idx on admin_sessions(expires_at);

create table app_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table rate_limit_events (
  id text primary key,
  bucket text not null,
  created_at timestamptz not null default now()
);

create index rate_limit_events_bucket_created_idx on rate_limit_events (bucket, created_at);
