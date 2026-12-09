# Sri Senthileswarar Peedam – 2027 Devotional Calendar

A Tamil-first devotional calendar app for **அருள்மிகு ஸ்ரீ செந்திலேஸ்வரர் பீடம்**.

## Project status

The GitHub repository has been created. This initial commit establishes the project brief and implementation plan. The Expo application source has not yet been added.

## Product goals

- Android and iOS application using Expo React Native and TypeScript.
- Tamil-first interface, with English support where required.
- 2027 daily calendar, Tamil date, tithi, nakshatra, festivals and observances.
- Daily panchangam for the temple location: சிவதேசம், வேலூர்-2, போளூர் வட்டம், திருவண்ணாமலை மாவட்டம்.
- Daily devotional songs using the supplied Devaram, Thiruvasagam and Thirumurai materials.
- Swamiji profile and temple photo gallery.
- Admin-managed temple events and announcements.
- Push notifications to registered app users when an authorised admin publishes an announcement.
- Offline access to core calendar content.

## Planned architecture

- App: Expo + React Native + TypeScript.
- Backend: Supabase (project ID supplied by the project owner: `acjwabmepdegfhruhnhh`).
- Database: calendar records, devotional songs, temple events, announcements, device push tokens and admin roles.
- Storage: temple and Swamiji images.
- Notifications: Expo Notifications with a server-side Supabase Edge Function; never expose service-role keys in the app.
- Access control: Supabase Auth + Row Level Security. Only authorised admins may create, publish, edit or archive temple announcements.

## Security and configuration

Do not commit Supabase service-role keys, Expo access tokens, push credentials, passwords, or other secrets. Use local environment variables and GitHub Actions secrets for CI/CD. The Supabase project connection and database schema still need to be verified before migrations are applied.

## Initial milestones

1. Inspect and scaffold the Expo application.
2. Build the mobile UI based on the approved HTML prototype.
3. Implement calendar/date navigation and location-aware panchangam.
4. Validate devotional content and song metadata.
5. Integrate Supabase Auth, tables, Storage and RLS.
6. Build admin announcement management.
7. Implement and test push notifications on physical Android and iOS devices.
8. Add offline support, run QA, and prepare release builds.

## Important content rules

- Public-facing interface should be Tamil-first.
- Use the location label **சிவதேசம்** in the app.
- Do not display internal validation/pending-review labels on public pages.
- Refer to the spiritual head as **சுவாமிகள் / Swamiji**; do not use founder terminology.
- Panchangam times and tithi start/end data must be checked for the temple location before being treated as final.

## Current backend verification

The supplied Supabase project ID could not be inspected through the connected Supabase account at the time this README was created. No database changes have been made.
