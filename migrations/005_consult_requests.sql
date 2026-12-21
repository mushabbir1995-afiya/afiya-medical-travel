create table consult_requests (
  id text primary key,
  reference text not null unique,
  full_name text not null,
  country text not null,
  email text not null,
  phone text not null,
  request_type text not null,
  specialty text not null,
  language text,
  note text not null,
  created_at timestamptz not null default now()
);

create index consult_requests_email_idx on consult_requests(email);
