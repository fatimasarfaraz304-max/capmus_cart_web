# Campus Cart — Web (Next.js)

This is the Next.js (App Router) rebuild of the original Campus Cart Expo/React Native
app. Same Supabase backend, same screens, same orange "campus marketplace" look —
adapted for the browser.

## Setup

```bash
npm install
cp .env.local.example .env.local
# then fill in your Supabase URL + anon key in .env.local
npm run dev
```

Open http://localhost:3000

## What changed vs. the React Native app

- **Routing**: React Navigation (stacks/tabs) → Next.js App Router. Each screen is now
  a folder under `app/`. `(main)` is the authenticated app shell (with the bottom nav),
  `(auth)` is login/signup.
- **Styling**: React Native `StyleSheet` → Tailwind CSS. All the original colors live in
  `tailwind.config.js` under the `cc-*` namespace (e.g. `bg-cc-primary`), copied 1:1 from
  the original `src/constants/theme.js`.
- **Storage**: `AsyncStorage` isn't needed on web — Supabase's JS client uses
  `localStorage` automatically in the browser.
- **Navigation params**: React Navigation let you pass whole objects (e.g. `listing`,
  `otherUser`) between screens. URLs can't carry that, so the chat page
  (`app/(main)/chats/[id]/page.js`) now re-fetches the conversation, listing, and other
  user directly from Supabase using just the conversation id from the URL.
- **Bottom tab bar**: rebuilt as `components/BottomNav.js`, a fixed bottom nav using
  `next/link` + `usePathname` for the active state — same look as the original tab bar.
- **Layout width**: the app is capped at `max-w-app` (480px) and centered, so it reads
  like a phone app even on a wide desktop browser — most students will use it on mobile
  anyway.

## Not yet wired up (same as the original app)

These menu items exist in the Profile screen but were never built out in the original
RN app either — they're placeholders for future work: My listings, My purchases,
Digital downloads, Settings. `Notices` is real and fully working.

## Project structure

```
app/
  layout.js              root layout, wraps everything in AuthProvider
  globals.css
  (auth)/
    layout.js             redirects to "/" if already logged in
    login/page.js
    signup/page.js
  (main)/
    layout.js             auth guard + renders BottomNav
    page.js                Home
    browse/page.js
    sell/page.js
    chats/page.js
    chats/[id]/page.js
    profile/page.js
    notices/page.js
    listing/[id]/page.js
components/
  BottomNav.js
  ListingCard.js
  AdBanner.js
  NoticeStrip.js
hooks/
  useAuth.js
  useListings.js
  useMessages.js
lib/
  supabase.js
  types.js
supabase-schema.sql        unchanged from the original — same database, same RLS
```

## Database

No schema changes. Run `supabase-schema.sql` in the Supabase SQL editor exactly as you
did for the original app — this web app talks to the same tables (`profiles`,
`listings`, `conversations`, `messages`, `notices`).
