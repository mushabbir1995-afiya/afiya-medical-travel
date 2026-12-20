create table quote_files (
  id text primary key,
  quote_id text not null references quote_requests(id) on delete cascade,
  original_name text not null,
  content_type text not null,
  byte_size integer not null,
  content bytea not null,
  created_at timestamptz not null default now()
);

create index quote_files_quote_id_idx on quote_files(quote_id);
