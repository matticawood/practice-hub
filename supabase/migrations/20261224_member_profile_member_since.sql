-- Add member_since to member_profile so the shared member-profile modal can show
-- a join date, matching the member-card "Member since" tag.
--
-- Same source-of-truth rule as member_list (20261224_member_list_member_since.sql):
-- prefer the real signup date from auth.users.created_at, fall back to the
-- allowed_emails.created_at. Additive only (new trailing column), so every
-- existing caller keeps working unchanged.
begin;

drop function if exists public.member_profile(uuid);
create function public.member_profile(p_member_key uuid)
returns table(member_key uuid, name text, avatar_url text, badge text, headline text,
              location text, instrument text, bio text, website text,
              instagram text, twitter text, youtube text, hue integer, pal integer,
              member_since text)
language sql stable security definer set search_path to 'public'
as $fn$
  select mi.member_key, mi.name, mi.avatar_url, ae.badge, ae.headline,
         ae.location, ae.instrument, ae.bio, ae.website,
         ae.instagram, ae.twitter, ae.youtube,
         public.avatar_hue(mi.email), public.avatar_palette_index(mi.email),
         coalesce(to_char(au.created_at, 'Mon YYYY'), to_char(ae.created_at, 'Mon YYYY'))
  from member_identities mi
  left join allowed_emails ae on lower(ae.email) = mi.email
  left join auth.users au on lower(au.email) = mi.email
  where mi.member_key = p_member_key;
$fn$;

revoke all on function public.member_profile(uuid) from public, anon;
grant execute on function public.member_profile(uuid) to authenticated, service_role;

commit;
