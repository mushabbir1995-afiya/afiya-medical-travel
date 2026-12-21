alter table partner_inquiries
  add column if not exists applicant_type text not null default 'Organisation';
