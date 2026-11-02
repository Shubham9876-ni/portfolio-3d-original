create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now(),
  constraint contact_messages_name_length
    check (char_length(btrim(name)) between 1 and 120),
  constraint contact_messages_email_format
    check (
      char_length(btrim(email)) between 3 and 254
      and btrim(email) ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    ),
  constraint contact_messages_subject_length
    check (char_length(btrim(subject)) between 1 and 160),
  constraint contact_messages_message_length
    check (char_length(btrim(message)) between 20 and 5000)
);

alter table public.contact_messages enable row level security;

revoke all on table public.contact_messages from public, anon, authenticated;
grant insert on table public.contact_messages to anon;

drop policy if exists "Allow anonymous contact submissions"
  on public.contact_messages;
create policy "Allow anonymous contact submissions"
  on public.contact_messages
  for insert
  to anon
  with check (true);