-- CART3R BOOST public chat setup
-- Run this entire script in Supabase Dashboard > SQL Editor.
create table if not exists public.public_chat_messages (
  id bigint generated always as identity primary key,
  display_name text not null check (char_length(display_name) between 1 and 20),
  message text not null check (char_length(message) between 1 and 500),
  created_at timestamptz not null default now()
);
alter table public.public_chat_messages enable row level security;
drop policy if exists "Anyone can read public chat" on public.public_chat_messages;
create policy "Anyone can read public chat"
on public.public_chat_messages for select
to anon, authenticated
using (true);
drop policy if exists "Anyone can post public chat" on public.public_chat_messages;
create policy "Anyone can post public chat"
on public.public_chat_messages for insert
to anon, authenticated
with check (
  char_length(trim(display_name)) between 1 and 20
  and char_length(trim(message)) between 1 and 500
);
grant select, insert on public.public_chat_messages to anon, authenticated;
grant usage, select on sequence public.public_chat_messages_id_seq to anon, authenticated;
-- Enable Realtime updates for this table.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'public_chat_messages'
  ) then
    alter publication supabase_realtime add table public.public_chat_messages;
  end if;
end $$;
