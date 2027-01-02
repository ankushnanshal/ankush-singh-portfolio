alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.experiences enable row level security;
alter table public.skills enable row level security;
alter table public.certifications enable row level security;
alter table public.education enable row level security;
alter table public.site_settings enable row level security;

revoke all on public.profiles from anon, authenticated;
revoke all on public.projects from anon, authenticated;
revoke all on public.project_media from anon, authenticated;
revoke all on public.experiences from anon, authenticated;
revoke all on public.skills from anon, authenticated;
revoke all on public.certifications from anon, authenticated;
revoke all on public.education from anon, authenticated;
revoke all on public.site_settings from anon, authenticated;

grant select on public.projects to anon;
grant select on public.project_media to anon;
grant select on public.experiences to anon;
grant select on public.skills to anon;
grant select on public.certifications to anon;
grant select on public.education to anon;
grant select on public.site_settings to anon;

grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.project_media to authenticated;
grant select, insert, update, delete on public.experiences to authenticated;
grant select, insert, update, delete on public.skills to authenticated;
grant select, insert, update, delete on public.certifications to authenticated;
grant select, insert, update, delete on public.education to authenticated;
grant select, insert, update, delete on public.site_settings to authenticated;
grant select on public.profiles to authenticated;

create policy "public_read_published_projects"
  on public.projects for select to anon
  using (is_published = true);

create policy "public_read_project_media"
  on public.project_media for select to anon
  using (exists (
    select 1 from public.projects
    where projects.id = project_media.project_id
    and projects.is_published = true
  ));

create policy "public_read_experiences"
  on public.experiences for select to anon
  using (true);

create policy "public_read_skills"
  on public.skills for select to anon
  using (true);

create policy "public_read_certifications"
  on public.certifications for select to anon
  using (true);

create policy "public_read_education"
  on public.education for select to anon
  using (true);

create policy "public_read_site_settings"
  on public.site_settings for select to anon
  using (true);

create policy "admin_all_projects"
  on public.projects for all to authenticated
  using (exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  ));

create policy "admin_all_project_media"
  on public.project_media for all to authenticated
  using (exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  ));

create policy "admin_all_experiences"
  on public.experiences for all to authenticated
  using (exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  ));

create policy "admin_all_skills"
  on public.skills for all to authenticated
  using (exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  ));

create policy "admin_all_certifications"
  on public.certifications for all to authenticated
  using (exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  ));

create policy "admin_all_education"
  on public.education for all to authenticated
  using (exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  ));

create policy "admin_all_site_settings"
  on public.site_settings for all to authenticated
  using (exists (
    select 1 from public.profiles
    where profiles.id = auth.uid()
    and profiles.role = 'admin'
  ));