insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

create policy "public_read_portfolio_media"
  on storage.objects for select to anon
  using (bucket_id = 'portfolio-media');

create policy "admin_manage_portfolio_media"
  on storage.objects for all to authenticated
  using (
    bucket_id = 'portfolio-media'
    and exists (
      select 1 from public.profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );