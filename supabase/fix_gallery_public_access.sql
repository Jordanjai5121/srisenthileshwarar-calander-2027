-- Fix: public Temple Gallery showed
-- "permission denied for function is_temple_admin"
--
-- Cause: RLS policies on public.temple_gallery (and storage.objects)
-- call public.is_temple_admin(), but the anon role has no EXECUTE
-- permission on that function, so every public gallery query fails.
--
-- Run this whole file once in Supabase Dashboard -> SQL Editor -> Run.
-- It is safe to run more than once.
--
-- Result: public visitors can read PUBLISHED gallery photos only.
-- Unpublished photos and all insert/update/delete stay admin-only.

-- 1) Let anon/authenticated execute the admin-check function.
--    The function only returns true/false for the current user;
--    granting EXECUTE does not make anyone an admin.
grant execute on function public.is_temple_admin() to anon, authenticated;

-- 2) Public read policy: published rows only.
drop policy if exists "Public can view published temple gallery"
  on public.temple_gallery;
create policy "Public can view published temple gallery"
  on public.temple_gallery
  for select
  to anon, authenticated
  using (is_published = true);

-- 3) Public read of the image files for published photos only
--    (needed so the site can create signed URLs for visitors).
drop policy if exists "Public can view published temple media"
  on storage.objects;
create policy "Public can view published temple media"
  on storage.objects
  for select
  to anon, authenticated
  using (
    bucket_id = 'temple-media'
    and exists (
      select 1
      from public.temple_gallery g
      where g.storage_path = storage.objects.name
        and g.is_published = true
    )
  );
