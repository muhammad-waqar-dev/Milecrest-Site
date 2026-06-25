<div align="center">

<img src="assets/images/icon.png" width="128" alt="Milecrest app icon" />

# Milecrest

**Reach the crest of every mile.**

A ranked running game for Android — log a run, earn XP, climb competitive tiers, unlock badges, and share stylized rank cards. Milecrest wraps the habit of running in a game loop.

![Expo SDK](https://img.shields.io/badge/Expo_SDK-56-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.85-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Platform](<https://img.shields.io/badge/platform-Android%20(iOS%20later)-3DDC84?logo=android&logoColor=white>)
![Status](https://img.shields.io/badge/status-in%20development-FBBF24)
![License](https://img.shields.io/badge/license-MIT-34D399)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Build Status](#build-status)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Design System](#design-system)
- [Brand & Mascot](#brand--mascot)
- [Data Model & Rank Engine](#data-model--rank-engine)
- [Roadmap](#roadmap)
- [Quality & Verification](#quality--verification)
- [Deployment](#deployment)
- [Appendix — Naming](#appendix--naming)
- [Appendix — Brand Asset Prompts](#appendix--brand-asset-prompts)
- [Support](#support)
- [License](#license)

---

## Overview

Most run trackers are commodities. Milecrest's hook is the **game wrapper** around running:

- **Earn XP** on every run (distance + pace based).
- **Climb tiers** — Bronze → Silver → Gold → Platinum → Diamond → Master → Elite.
- **Rank decay** — your rank drops if you stop running (the retention hook).
- **Distance leaderboards** — 800m, 1K, 5K, 10K, half, marathon.
- **Badges** — milestones, streaks, finisher achievements.
- **Shareable rank cards** — auto-generated recaps for social, the organic growth engine.

The app is **local-first**: there is no backend yet, and the full competitive UI is populated with
realistic seeded/mock data. A real backend can be added later behind the same screens with zero UI
rework, thanks to clearly isolated data and persistence seams.

> **Assets note.** All shipped assets are original or royalty-free/licensed — no third-party images,
> logos, fonts, or screenshots ship in this app. This avoids Play Store rejection and IP complaints.

---

## Build Status

Milecrest is built in **runnable, demoable phases** (see the [Roadmap](#roadmap)).

| Phase | Scope                                    |     Status     |
| ----: | ---------------------------------------- | :------------: |
|     0 | Project setup & tooling                  |  ✅ Complete   |
|     1 | Design system & navigation skeleton      |  ✅ Complete   |
|     2 | Onboarding, permission priming & profile |  ✅ Complete   |
|     3 | Run tracking (live GPS)                  |  ✅ Complete   |
|     4 | Rank / XP / badges engine                |  ✅ Complete   |
|     5 | Leaderboards & social UI                 |  ✅ Complete   |
|     6 | Share cards, content & polish            |  ✅ Complete   |
|     7 | Assets & branding (mascot logo + icon)   |  ✅ Complete   |
|     8 | Dev build → native features → Play Store | 🚧 In progress |

The current build boots in **Expo Go (SDK 56)** on a physical Android device — no native build
required yet. A few features are intentionally gated behind the first **dev build** (made before
Phase 8): a real tiled map, background tracking, MMKV persistence, and share-card **image capture**.
See [Architecture](#architecture).

---

## Features

**Available now (Phases 0–6):**

- 🎬 **Onboarding flow** — swipeable intro slides, location-permission priming (real foreground
  permission request), and profile setup (name, avatar, goal distance, weekly target).
- 📍 **Live run tracking** — real foreground GPS: live distance, pace & time, route drawn as an
  SVG polyline, pause/resume/finish, screen kept awake, and a post-run summary saved to SQLite.
- 🏆 **Rank engine** — real XP per run (distance × pace factor + completion bonus), seven tiers
  (Bronze → Elite), inactivity **decay**, **badge** unlock rules, and an animated **rank-up reveal**
  with haptics.
- 🏠 **Dashboard** — live hero rank card (real tier + XP progress), weekly distance, run count, and
  recent runs.
- 🏅 **Leaderboards** — Overall (by XP) + distance tabs (800m → marathon, by best time), a
  Global/Friends toggle, and **you inserted at your true position** among seeded competitors.
- 🎖️ **Achievements** — badge gallery driven by real unlock state.
- 👤 **Profile** — live rank + lifetime stats from your saved runs.
- 📤 **Share card** — stylized recap card with a working share sheet (text/link now; image export at
  the dev build).
- ⚙️ **Settings** — units toggle (km/mi, persisted), replay onboarding, reset profile.
- 🌑 **Dark-first design system** — tokens, fonts, and 14 reusable components.
- ♿ **Accessibility** — roles/labels/state on interactive controls.
- 💾 **Local persistence** — settings, profile, rank, and runs survive app restarts.

**Coming next:** final branding assets (icon, splash, badges, promo media), then the production dev
build + Play Store release — which also turns on the real map, background tracking, MMKV, and
share-card image capture.

---

## Tech Stack

| Concern         | Library                                                                                                                                  |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Core            | **Expo SDK 56** + React Native 0.85 + **TypeScript** (strict, managed workflow)                                                          |
| Navigation      | `expo-router` (file-based: tabs + stacks, route guards)                                                                                  |
| State           | `zustand` (with `persist` middleware)                                                                                                    |
| Persistence     | `@react-native-async-storage/async-storage` (settings/profile/rank) → `react-native-mmkv` at the dev build; `expo-sqlite` for `runs`     |
| Location / GPS  | `expo-location` (live foreground tracking) + `expo-keep-awake`                                                                           |
| Animation/Media | `react-native-reanimated` v4 + `react-native-worklets`; `expo-image` + `expo-video` (mascot stills/loops); `lottie-react-native` (later) |
| UI / Feel       | `expo-linear-gradient`, `expo-blur`, `expo-haptics`, `react-native-svg`                                                                  |
| Sharing         | React Native `Share` (text/link now) → `react-native-view-shot` + `expo-sharing` (image capture, at the dev build)                       |
| Icons / Fonts   | `lucide-react-native` · `@expo-google-fonts/sora` + `@expo-google-fonts/inter`                                                           |
| Utils           | `date-fns`                                                                                                                               |
| Quality         | ESLint (`eslint-config-expo`, flat) + Prettier + TypeScript strict + **jest-expo** (engine unit tests)                                   |
| Build / Release | EAS Build & Submit (cloud builds, no Mac required)                                                                                       |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18 (tested on 22.x)
- **Expo Go** app installed on a physical **Android** device (SDK 56 build)
- A code editor (VS Code recommended)

> No Android Studio or Mac is required for the current phases — the app runs in Expo Go via QR code.

### Installation

```bash
git clone https://github.com/muhammad-waqar-dev/Milecrest.git
cd Milecrest
npm install
```

### Running the app

```bash
npm start
```

Then scan the QR code with the **Expo Go** app on your Android phone. If your phone and computer are
not on the same network, use a tunnel:

```bash
npx expo start --tunnel
```

The first bundle takes longer (cold Metro build); subsequent reloads are incremental via Fast Refresh.

### Development build (Phase 8 — full native features)

Expo Go can't run native modules (real map, background tracking, MMKV, view-shot). To use those you
build a **development build** once — your own app container that still has Fast Refresh, just like
Expo Go. Cloud-built via EAS, so no Android Studio is needed on Windows.

1. **Create a free Expo account** at [expo.dev](https://expo.dev).
2. **Log in the CLI** (one-time, on your computer): `npx eas-cli login`
3. **Link the project** (creates the EAS project + writes `extra.eas.projectId` into `app.json`):
   `npx eas-cli init`
4. **Build the dev client** (cloud, ~10–15 min): `npx eas-cli build --profile development --platform android`
5. When it finishes, open the build's **QR/link** on your phone → download the **APK** → install
   (allow "install from unknown sources" the first time). A **Milecrest** app icon appears.
6. **Run it:** `npx expo start --dev-client` → open the Milecrest app (or scan the QR). Develop with
   Fast Refresh exactly like Expo Go.

You only rebuild (step 4) when **native** modules/config change — everyday JS/UI edits hot-reload.

#### Enabling the real map (`react-native-maps`)

The route map needs a **Google Maps API key**:

1. [Google Cloud Console](https://console.cloud.google.com) → create/select a project.
2. Enable **"Maps SDK for Android"** (APIs & Services → Library).
3. Credentials → **Create credentials → API key** → copy it.
4. Replace `REPLACE_WITH_GOOGLE_MAPS_API_KEY` in `app.json`
   (`expo.android.config.googleMaps.apiKey`) with your key.
5. **Rebuild the dev client** (native change): `npx eas-cli build --profile development --platform android`.

> Google requires a billing account (card) on the project, but **mobile Maps SDK usage is free** within
> the generous free tier — normal testing won't be charged. Restrict the key to your Android package
> (`com.milecrest.app`) for production.

---

## Available Scripts

| Script                  | Description                                           |
| ----------------------- | ----------------------------------------------------- |
| `npm start`             | Start the Metro dev server (QR for Expo Go)           |
| `npm run android`       | Start and open on a connected Android device/emulator |
| `npm run ios`           | Start and open on iOS (requires macOS)                |
| `npm run web`           | Start the web build                                   |
| `npm test`              | Run the engine unit tests (jest)                      |
| `npm run lint`          | Run ESLint                                            |
| `npm run format`        | Format the codebase with Prettier                     |
| `npm run format:check`  | Verify formatting without writing                     |
| `npm run typecheck`     | Run `tsc --noEmit` (strict type check)                |
| `npm run reset-project` | Reset to a blank Expo Router starter                  |

---

## Project Structure

```
Milecrest/
├── src/
│   ├── app/                    # expo-router routes (file-based)
│   │   ├── _layout.tsx         # root: font + hydration gate, dark theme, onboarding guard, decay
│   │   ├── +not-found.tsx
│   │   ├── (tabs)/             # Home, Leaderboards, Achievements, Profile, Settings
│   │   ├── onboarding/         # swipe slides + permission priming
│   │   ├── run/                # live run screen (GPS, metrics, in-place summary)
│   │   └── share/              # share card screen
│   ├── components/             # 14 reusable UI components (design system)
│   ├── features/
│   │   ├── onboarding/         # ProfileSetup
│   │   └── run/                # RunSummary, RankUpReveal
│   ├── theme/                  # color, typography, spacing, font tokens
│   ├── store/                  # zustand stores (settings, profile, rank, active run)
│   ├── lib/                    # storage / location / share seams, haptics, geo, format
│   ├── engine/                 # rank.ts · decay.ts · badges.ts (+ *.test.ts) — pure logic
│   ├── db/                     # expo-sqlite setup + run queries
│   └── data/                   # seeded leaderboard generator + ranking (+ test)
├── assets/
│   ├── images/                 # generated app icon, adaptive icon, splash, favicon
│   └── mascot/                 # 3D mascot kit (PNG stills + MP4 loops) + promo/
├── scripts/
│   ├── generate-icons.js       # mascot head → PNG icon/splash/favicon (sharp)
│   ├── optimize-mascot.js      # downsize mascot PNGs for mobile
│   └── cutout-mascot.js        # remove baked checkerboard → true transparency
├── app.json                    # Expo app config (icon, splash, plugins)
├── eas.json                    # EAS build/submit profiles
├── jest.config.js              # jest-expo preset + @/* mapping
├── eslint.config.js            # flat ESLint config (+ Prettier)
└── tsconfig.json               # strict TypeScript + @/* path alias
```

---

## Architecture

A few deliberate decisions keep the codebase backend-ready and maintainable:

- **Pure engine (`src/engine/`).** All game math — XP (`rank.ts`), inactivity decay (`decay.ts`),
  and badge unlock rules (`badges.ts`) — is pure, local, and **unit-tested** (jest). No React/RN
  imports, so it's trivially testable and backend-swappable.
- **Persistence seam (`src/lib/storage.ts`).** The only module that touches a key/value store.
  Backed by AsyncStorage today (Expo Go-compatible) and swaps to `react-native-mmkv` at the dev
  build — with **zero call-site changes**, because every store imports through this seam.
- **Location seam (`src/lib/location.ts`).** All `expo-location` access (permission, services
  check, foreground watch, single fix) is centralized in one place.
- **Sharing seam (`src/lib/share.ts`).** Text/link share works now via RN `Share`; image capture
  (`react-native-view-shot`) drops in at the dev build — the `<ShareCard>` and its capture ref are
  already wired, so it's a one-function change.
- **Swappable map (`RouteMap`).** Renders the route as an SVG polyline in Expo Go; swapping in
  `react-native-maps` at the dev build is a single-component change — the `points` prop is unchanged.
- **Deterministic mock data (`src/data/leaderboard.ts`).** A seeded PRNG produces a stable field of
  competitors; a real backend can replace it behind the same `build*Board` functions.
- **Route guards.** Onboarding gating uses `expo-router`'s `Stack.Protected` behind a hydration
  gate, so first-launch users see onboarding and returning users go straight to the app with no
  flash.
- **Design tokens first.** Every component reads from `src/theme` — no hard-coded colors or
  spacing — so a global restyle is a single-file change.

---

## Design System

**Dark-first, premium athletic aesthetic.** All tokens live in `src/theme/`.

### Colors

| Token                            | Value                             |
| -------------------------------- | --------------------------------- |
| Background base                  | `#0A0B0F`                         |
| Surface / Elevated               | `#14161D` / `#1C1F29`             |
| Primary gradient (brand/CTA)     | `#3B82F6 → #8B5CF6`               |
| Accent (energy/go)               | `#22D3EE`                         |
| Success / Warning / Danger       | `#34D399` / `#FBBF24` / `#F43F5E` |
| Text primary / secondary / muted | `#F5F7FA` / `#9AA3B2` / `#5B6473` |

**Rank tiers:** Bronze `#CD7F32` · Silver `#C0C0C0` · Gold `#FFD700` · Platinum `#5BC0EB`
· Diamond `#B9F2FF` · Master & Elite (animated gradients).

### Typography

- **Display / stats:** Sora · **Body / UI:** Inter (both licensed Google Fonts)
- **Type scale (pt):** 12 · 14 · 16 · 20 · 24 · 32 · 48

### Spacing & Shape

- **4-pt grid:** 4 · 8 · 12 · 16 · 24 · 32 · 48
- **Radius:** 12 (cards) · 20 (hero) · 999 (pills)
- **Elevation:** soft shadows + colored glow on rank/CTA elements

### Components (`src/components/`)

`RankCard` · `StatTile` · `LeaderboardRow` · `BadgeChip` · `GradientButton` · `ProgressBar`
· `TabBar` · `EmptyState` · `ScreenHeader` · `TextField` · `Chip` · `Stepper` · `RouteMap` · `ShareCard`
· `Mascot` · `MascotVideo` · `Screen`

---

## Brand & Mascot

Milecrest's identity is the **bunny mascot** — a cute 3D plush rabbit in streetwear (charcoal fur,
gold-framed sunglasses, black tee, cream shorts, orange running sneakers). It's both the **logo/app
icon** and an in-app character (onboarding, celebrations, empty states, marketing).

<p align="center">
  <img src="assets/mascot/mascot-hero.png" height="150" alt="Milecrest mascot — hero" />
  <img src="assets/mascot/mascot-run.png" height="150" alt="Milecrest mascot — running" />
  <img src="assets/mascot/mascot-celebrate.png" height="150" alt="Milecrest mascot — celebrating" />
  <img src="assets/mascot/mascot-rest.png" height="150" alt="Milecrest mascot — resting" />
</p>

### Logo & app icon

- **The logo is the bunny** (the earlier mountain "M" mark was retired). In-app, the mascot is the
  brand mark via the `Mascot` component (loading screen, Profile header, ShareCard header).
- **App icon + splash + favicon + Android adaptive** — generated from the mascot head
  (`assets/mascot/mascot-head.png`) composited on the brand gradient by `scripts/generate-icons.js`
  (`npm run generate:icons`, uses `sharp`) into `assets/images/`: `icon.png` (1024),
  `android-icon-foreground.png`, `android-icon-background.png`, `splash-icon.png`, `favicon.png`.

### Mascot character

A cute **3D plush rabbit** with a streetwear-athlete look: soft charcoal-grey fur, tall ears, black
gold-framed sunglasses, an oversized black tee with a small white mountain logo, cream shorts, and
orange-and-white running sneakers. Friendly, modern, Gen-Z — used to make the app feel alive.

**Asset kit** (in `assets/mascot/`):

| File                         | Type                         | Used for                       |
| ---------------------------- | ---------------------------- | ------------------------------ |
| `mascot-hero.png`            | PNG (transparent)            | Loading screen, Profile header |
| `mascot-run.png`             | PNG (transparent)            | Run screen (idle)              |
| `mascot-head.png`            | PNG (transparent)            | App icon + in-app logo source  |
| `mascot-celebrate.png`       | PNG (transparent)            | (spare celebration still)      |
| `mascot-rest.png`            | PNG (transparent)            | Home empty state               |
| `mascot-run.mp4`             | MP4 loop (dark `#0A0B0F` bg) | Onboarding welcome hero        |
| `mascot-celebrate.mp4`       | MP4 loop (dark `#0A0B0F` bg) | Rank-up celebration            |
| `promo/promo-scene1-run.mp4` | MP4                          | Marketing promo (not bundled)  |

- **Components:** `Mascot` (stills, via `expo-image`) and `MascotVideo` (looping, muted, via
  `expo-video` — UI animations never auto-play sound).
- **Source & rights:** generated with **Google Flow (Veo 3 / Imagen)** from the prompts in
  [Appendix — Brand Asset Prompts](#appendix--brand-asset-prompts); original, commercial-use assets
  (no third-party/stock art — see the [Assets note](#overview)).
- **Asset prep (`scripts/`):** the exports had baked-in "transparency" checkerboards (opaque), so
  `cutout-mascot.js` flood-fills them to true alpha and `optimize-mascot.js` downsizes them to
  ~150–200 KB. (The grey head needed an AI cutout; see git history.)

### Promo video (marketing)

A ~15–30s vertical (9:16) promo for the Play Store listing + Instagram Reels, built in Flow as four
stitched scenes with a voice-over and music:

| Scene          | Content                                                                        | Status       |
| -------------- | ------------------------------------------------------------------------------ | ------------ |
| 1 — Run        | Mascot runs through a neon dawn city; "Every run counts."                      | ✅ Generated |
| 2 — Rank up    | Finish line → leap + confetti → GOLD badge reveal; "Earn XP. Climb the ranks." | ⏳ Pending   |
| 3 — Share      | Mascot shows a glowing rank card; "Show the world your crest."                 | ⏳ Pending   |
| 4 — Logo outro | Mark draws in + wordmark + tagline voice-over.                                 | ⏳ Pending   |

Full scene prompts are in [Appendix — Brand Asset Prompts](#appendix--brand-asset-prompts).

### Palette note

The mascot introduces an **orange** sneaker accent (`~#F08A3C`) alongside the core dark +
blue/violet/cyan theme — a candidate secondary accent when the color/theme pass happens.

---

## Data Model & Rank Engine

**Storage:** `expo-sqlite` for `runs`; key/value seam for `profile`, `rankState`, `badges`, `settings`.

```ts
Run        { id, startedAt, distanceM, durationS, avgPaceSPerKm, route[], xpEarned, category }
RankState  { totalXP, tier, perDistanceXP{800m,1k,5k,10k,half,marathon}, lastRunAt }
Profile    { name, avatar, goalDistance, weeklyTargetKm }
Badges     { unlockedIds[] }
MockLeaderboard  // generated seed of N runners per category
```

**XP / rank formula (implemented; constants are tunable):**

- `xp = round(distanceKm * 10 * paceFactor) + completionBonus`
  - `paceFactor` rewards faster pace (clamped 0.8–1.6, reference 6:00/km)
  - `completionBonus` scales by category (marathon » 5K)
- **Tiers** by cumulative XP thresholds: Bronze → … → Elite.
- **Decay:** after a **4-day** grace, a small daily XP amount is subtracted per inactive day (floored at 0).

> All logic is **pure and local** in `src/engine/` (`rank.ts`, `decay.ts`, `badges.ts`) — unit-tested
> and backend-swappable.

---

## Roadmap

Each phase ends in a **runnable, demoable app** on an Android device.

- **✅ Phase 0 — Setup & Tooling.** Expo + TS + `expo-router`, ESLint/Prettier, `zustand`,
  AsyncStorage/SQLite, EAS profiles.
- **✅ Phase 1 — Design System.** Theme tokens, fonts, core components, dark navigation skeleton,
  placeholder screens wired.
- **✅ Phase 2 — Onboarding & Profile.** Swipe slides, permission priming, profile setup, local
  persistence, route guards.
- **✅ Phase 3 — Run Tracking.** Live foreground GPS, SVG route + live metrics, pause/resume/finish,
  post-run summary saved to SQLite. _(Real tiled map + background tracking deferred to the dev build.)_
- **✅ Phase 4 — Rank / XP / Badges Engine.** `rank.ts`/`decay.ts`/`badges.ts`, XP award on save,
  tier thresholds, inactivity decay, badge unlock rules, the rank-up reveal animation — unit-tested.
- **✅ Phase 5 — Leaderboards & Social UI.** Deterministic seeded generator, Overall + distance
  tabs, Global/Friends toggle, user inserted at true rank from real data.
- **✅ Phase 6 — Share Cards, Content & Polish.** `ShareCard` + working text/link share, micro-
  interactions, accessibility pass. _(Image capture + Lottie celebrations deferred to the dev build / assets.)_
- **✅ Phase 7 — Assets & Branding.** Bunny mascot logo + generated app icon/splash/favicon, mascot
  woven through the app. _(Illustrations + promo scenes 2–4 + store graphics are external hand-offs.)_
- **🚧 Phase 8 — Dev build → native features → Play Store.** Dev-build pipeline ready
  (`expo-dev-client`, `eas.json`); next, turn on the real map, background tracking, MMKV, and
  view-shot capture, then perf hardening, privacy policy, EAS production AAB → internal testing →
  production.

---

## Quality & Verification

- **Unit tests:** `npm test` — the pure engine + leaderboard logic (XP, pace factor, tier
  thresholds, decay, badge rules, ranking/user-insertion) are covered by jest-expo.
- **Static checks:** `npm run typecheck` (strict TS), `npm run lint`, `npm run format:check` — all
  clean.
- **Bundle check:** `npx expo export --platform android` verifies the app compiles end-to-end.
- **Per phase:** run on a physical Android device via Expo Go; verify the phase's key flows.
- **Run flow:** walk a short loop → confirm GPS path, distance, pace, save, and the XP/rank update.
- **Release gate:** `eas build -p android --profile preview` → install → smoke test → promote to
  internal testing.

---

## Deployment

Android-first, via **EAS** (cloud builds — no Mac required):

1. Google Play Developer account ($25 one-time).
2. App signing via **Play App Signing** (EAS manages the upload key).
3. `eas build -p android --profile production` → **.aab**.
4. `eas submit -p android` (or manual upload).
5. Store listing: title, descriptions, feature graphic, screenshots, promo video.
6. **Privacy policy URL** (mandatory — app uses location) · **Data Safety** form · **content rating**.
7. Release track: **Internal** → **Closed/Open testing** → **Production**.
8. **iOS later:** same codebase → `eas build/submit -p ios` (requires an Apple Developer account).

EAS profiles (`development`, `preview`, `production`) are pre-configured in `eas.json`.

---

## Appendix — Naming

**Milecrest** = _"reach the crest of every mile"_ — the rank/summit differentiator is baked into the
name. Verified-clear backups considered during naming: **Surgemile · Sprintia · Runara · Kovra**.

Before branding spend, confirm directly:

- Domain `milecrest.com` (fallbacks `milecrest.app`, `getmilecrest.com`).
- `Milecrest` trademark in Class 9 (software) / 41 (fitness) at the USPTO.

---

## Appendix — Brand Asset Prompts

The exact generation prompts (Google Flow / Veo 3 + Imagen) used for the mascot kit and promo, kept
here for reproducibility and consistent regeneration. **Shared character:** _"a cute 3D rendered
plush mascot rabbit, soft charcoal-grey fur, tall ears with dark-pink inner ears, small pink nose,
black sunglasses with thin gold frames, oversized black t-shirt with a small white mountain logo,
cream off-white shorts, orange-and-white running sneakers — same character, soft studio lighting,
premium app mascot, octane render, high detail."_

### Still images (transparent PNG)

- **Hero** (`mascot-hero.png`): shared character + "confident standing pose, facing forward, slight
  smile, full body, centered. Transparent background, export as PNG."
- **Run** (`mascot-run.png`): + "dynamic running pose mid-stride, leaning forward, arms pumping, full
  body, side view. Transparent PNG."
- **Head** (`mascot-head.png`): + "close-up of head and shoulders only, facing camera, ears up.
  Transparent PNG." (icon source)
- **Celebrate** (`mascot-celebrate.png`): + "joyful jumping pose, both arms raised, big happy smile,
  full body. Transparent PNG."
- **Rest** (`mascot-rest.png`): + "relaxed sitting pose, calm expression, full body. Transparent PNG."

### Loop videos (MP4, solid dark `#0A0B0F` background, ~3s seamless loop, silent)

- **Run** (`mascot-run.mp4`): + "runs in place in a seamless loop, legs cycling, ears bouncing, side
  view, static camera."
- **Celebrate** (`mascot-celebrate.mp4`): + "jumps and cheers with arms raised in a seamless loop,
  ears bouncing, static camera."

### Promo video (9:16 vertical, voiced, four stitched scenes)

1. **Run** — "runs along a dark city street at dawn with blue/violet neon, side-tracking camera,
   motion blur, sense of speed. Audio: upbeat electronic music, footsteps; narrator: _'Every run counts.'_"
2. **Rank up** — "crosses a glowing finish line, leaps celebrating, blue-to-violet burst + confetti,
   a GOLD rank badge with a white mountain emblem shines. Audio: triumphant drop + chime + cheer;
   narrator: _'Earn XP. Climb the ranks.'_"
3. **Share** — "holds up a phone showing a glowing GOLD rank card that lifts off and shimmers. Audio:
   swoosh; narrator: _'Show the world your crest.'_"
4. **Logo outro** — "on `#0A0B0F`, the mountain mark draws in, then 'Milecrest' + tagline. Audio:
   resolve; narrator: _'Milecrest. Reach the crest of every mile.'_"

> Generate each scene in 9:16, keep the same mascot (use `mascot-hero.png` as a reference ingredient),
> use one consistent narrator voice, then stitch 1→2→3→4 in Flow's scene builder and trim to 15–30s.
> Also export a 16:9 version for the Play Store listing.

---

## Support

- **Company:** Milecrest.io
- **Support email:** [support@milecrest.io](mailto:support@milecrest.io)
- **Privacy policy:** _(required before Play Store launch — app uses location)_

> These details are used for the Play Store listing (developer contact + support email) and the app's
> Settings → Support / About screen.

---

## License

Released under the **MIT License** — see [LICENSE](LICENSE). © 2026 Muhammad Waqar (Milecrest.io).

> The MIT license covers the **source code**. The **Milecrest name, logo mark, and mascot artwork**
> are brand assets and are not granted under it.

<div align="center">

_Built with Expo + React Native · [support@milecrest.io](mailto:support@milecrest.io)_

</div>
