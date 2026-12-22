-- Portfólio: todos podem ler o site, só quem está em "admins" pode alterar.

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create table public.conteudo (
  id int primary key check (id = 1),
  dados jsonb not null,
  atualizado_em timestamptz not null default now()
);
alter table public.conteudo enable row level security;
revoke all on public.conteudo from anon, authenticated;
grant select on public.conteudo to anon, authenticated;
grant insert, update on public.conteudo to authenticated;

create policy "todos leem" on public.conteudo for select to anon, authenticated using (true);
create policy "admin cria" on public.conteudo for insert to authenticated with check (public.is_admin());
create policy "admin altera" on public.conteudo for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Fotos: leitura pública pelo endereço, envio e exclusão só pelo admin.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 5242880, array['image/jpeg']);

create policy "admin lista fotos" on storage.objects for select to authenticated
  using (bucket_id = 'fotos' and public.is_admin());
create policy "admin envia fotos" on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and public.is_admin());
create policy "admin apaga fotos" on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and public.is_admin());

-- Depois de criar o seu usuário no painel (Authentication > Users), rode:
-- insert into public.admins (user_id) select id from auth.users where email = 'SEU-EMAIL';
