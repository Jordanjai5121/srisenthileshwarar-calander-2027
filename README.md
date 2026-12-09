# Sri Senthileswarar 2027 Calendar

Expo SDK 54 · Expo Router · React Native · TypeScript · Supabase.

## Local setup
1. Copy `.env.example` to `.env`.
2. Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the Supabase project Connect panel.
3. Run `npm install` and `npx expo start`.

Only a Supabase publishable key belongs in the client. Never expose a service-role or secret key.

## Admin workspace
Sign in at `/admin/login`. Active admin roles are checked against `public.admin_profiles`; Supabase RLS enforces writes.

Admin CRUD currently includes:
- Calendar days + daily Panchangam (Tamil date, holidays, sunrise/sunset, Rahu Kalam, Yamagandam, Kuligai, Nalla Neram, tithi, nakshatra).
- Temple events.
- Announcements.
- Devotional songs.

New calendar, event and announcement records remain unpublished unless explicitly published. Verify Panchangam and observances against temple-approved Sivadesam source material before publication. Announcement push preference is stored only; server-side push delivery is not deployed yet.

Temple Gallery upload is the next sub-milestone and will use the private Storage bucket.
