create table partner_inquiries (
  id text primary key,
  reference text not null unique,
  full_name text not null,
  organisation text not null,
  country text not null,
  email text not null,
  phone text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index partner_inquiries_email_idx on partner_inquiries(email);
