begin;

-- Add a trustworthy join date to member_list for the community "Member since" tag.
--
-- allowed_emails.created_at was stamped by the onboarding migration and can't be
-- trusted as a real join date (see 20260610_welcome_backfill.sql). The real signup
-- timestamp is auth.users.created_at, which correctly places founding members
-- earliest (Apr-Jun 2026) and spans nine months of genuine signups.
--
-- Returned preformatted as "Mon YYYY" (the tag's exact text). LEFT JOIN so a member
-- with no matching auth row still lists; for those (e.g. Circle-era members who sign
-- in under a different email) we fall back to allowed_emails.created_at, which Stripe
-- confirmed matches their real customer-creation month (Apr 2026 for both current
-- cases). Additive column: existing callers ignore it.
drop function if exists public.member_list();
create function public.member_list()
returns table(member_key uuid, name text, headline text, location text, instrument text,
              avatar_url text, badge text, bio text, website text,
              instagram text, twitter text, youtube text, pal integer, hue integer,
              member_since text)
language sql stable security definer set search_path to 'public'
as $fn$
  select mi.member_key, ae.name, ae.headline, ae.location, ae.instrument,
         ae.avatar_url, ae.badge, ae.bio, ae.website,
         ae.instagram, ae.twitter, ae.youtube,
         public.avatar_palette_index(mi.email), public.avatar_hue(mi.email),
         coalesce(to_char(au.created_at, 'Mon YYYY'), to_char(ae.created_at, 'Mon YYYY'))
  from allowed_emails ae
  join member_identities mi on mi.email = lower(ae.email)
  left join auth.users au on lower(au.email) = lower(ae.email)
  where ae.subscription_status = 'active'
    and ae.onboarded = true
    and nullif(btrim(ae.name), '') is not null
    and lower(btrim(coalesce(ae.badge, ''))) <> 'reviewer'
    and lower(ae.email) not in ('mcawoodcanada@gmail.com',
                                'reviewer@matthewcawood.com',
                                'enquiries@matthewcawood.com')
  order by ae.name asc
$fn$;

revoke all on function public.member_list() from public, anon;
grant execute on function public.member_list() to authenticated, service_role;

commit;
