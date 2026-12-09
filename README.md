# Sri Senthileswarar Peedam – 2027 Devotional Calendar

Tamil-first Expo + React Native + TypeScript app for **அருள்மிகு ஸ்ரீ செந்திலேஸ்வரர் பீடம்**, சிவதேசம்.

## Stack
- Expo SDK 54, Expo Router, React Native and TypeScript
- Supabase Auth, Postgres, RLS and Storage
- Tamil-first UI with English support planned

## Run locally
1. Install Node.js LTS.
2. Copy `.env.example` to `.env` and add the Supabase project URL and publishable/anon key.
3. Run `npm install` and `npx expo start`.

Never put a Supabase service-role key in the app. Admin privileges are checked against `admin_profiles` and enforced by RLS.

## Content integrity
Panchangam times, tithi transitions, festivals and Tamil calendar details must come from temple-approved source material and be checked for சிவதேசம். Placeholder screens intentionally do not invent calendar data.

## First milestone
Mobile app shell, devotional home screen, feature navigation, Supabase client and protected admin sign-in/dashboard foundation. Admin content CRUD, source data ingestion, offline cache, push notifications and release QA remain future milestones.
