-- Base schema assumptions for the current UI data layer:
-- brands(id, name, slug, industry, client_company_name, client_contact_email, accent, summary)
-- projects(id, brand_id, name, code, status, summary)
-- tasks(id, project_id, brand_id, title, content_type, status, due_date, updated_at, assignee, preview_label, preview_type, current_version_id)
-- task_versions(id, task_id, version_number, label, title, created_at, created_by, change_summary, preview_summary)
-- comments(id, task_id, task_version_id, author_name, author_role, body, created_at, is_internal)
-- approvals(id, task_id, task_version_id, actor_name, actor_role, decision, note, created_at)
-- profiles(id uuid primary key references auth.users, role text, email text)
-- brand_members(brand_id uuid, profile_id uuid, member_type text)

alter table brands enable row level security;
alter table projects enable row level security;
alter table tasks enable row level security;
alter table task_versions enable row level security;
alter table comments enable row level security;
alter table approvals enable row level security;

create policy "admins can manage brands"
on brands for all
using (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
)
with check (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);

create policy "brand members can read brands"
on brands for select
using (
  exists (
    select 1 from brand_members
    where brand_members.brand_id = brands.id
      and brand_members.profile_id = auth.uid()
  )
);

create policy "admins or brand members can read projects"
on projects for select
using (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
  or exists (
    select 1 from brand_members
    where brand_members.brand_id = projects.brand_id
      and brand_members.profile_id = auth.uid()
  )
);

create policy "admins or brand members can read tasks"
on tasks for select
using (
  exists (
    select 1 from profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
  or exists (
    select 1 from brand_members
    where brand_members.brand_id = tasks.brand_id
      and brand_members.profile_id = auth.uid()
  )
);

create policy "admins or brand members can read versions"
on task_versions for select
using (
  exists (
    select 1 from tasks
    join brand_members on brand_members.brand_id = tasks.brand_id
    where tasks.id = task_versions.task_id
      and brand_members.profile_id = auth.uid()
  )
  or exists (
    select 1 from profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);

create policy "clients cannot see internal comments"
on comments for select
using (
  (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
        and profiles.role = 'admin'
    )
    or exists (
      select 1 from profiles
      where profiles.id = auth.uid()
        and profiles.role = 'team'
    )
  )
  or (
    coalesce(is_internal, false) = false
    and exists (
      select 1 from tasks
      join brand_members on brand_members.brand_id = tasks.brand_id
      where tasks.id = comments.task_id
        and brand_members.profile_id = auth.uid()
    )
  )
);

create policy "brand members can insert comments"
on comments for insert
with check (
  exists (
    select 1 from tasks
    join brand_members on brand_members.brand_id = tasks.brand_id
    where tasks.id = comments.task_id
      and brand_members.profile_id = auth.uid()
  )
);

create policy "brand members can read approvals"
on approvals for select
using (
  exists (
    select 1 from tasks
    join brand_members on brand_members.brand_id = tasks.brand_id
    where tasks.id = approvals.task_id
      and brand_members.profile_id = auth.uid()
  )
  or exists (
    select 1 from profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);

create policy "brand members can insert approvals"
on approvals for insert
with check (
  exists (
    select 1 from tasks
    join brand_members on brand_members.brand_id = tasks.brand_id
    where tasks.id = approvals.task_id
      and brand_members.profile_id = auth.uid()
  )
);
