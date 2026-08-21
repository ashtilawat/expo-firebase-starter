# expo-firebase-starter

An Expo (React Native) app scaffolded for **MOBILE-SMOKE**: a minimal, reliable
project that boots to a readable home screen with no login wall, paywall, or
onboarding in the way. It exists so a bot (or a human) can install the app,
open it, and confirm it renders without crashing.

The home screen exposes two `testID`s for automated smoke checks:

- `home-screen` — the root screen container.
- `boot-ok` — a visible `factory-smoke` text node that proves the JS bundle
  ran and rendered.

Firebase and other product features are intentionally **not** included yet.
Keeping the critical path (cold boot → first paint) free of third-party SDKs,
auth, and native modules keeps this scaffold easy to verify and easy to build
on top of.

## Requirements

- [Node.js](https://nodejs.org/) 20 LTS or newer
- npm (bundled with Node)
- The [Expo Go](https://expo.dev/go) app on a physical device, and/or
  Xcode (for the iOS Simulator) and/or Android Studio (for the Android
  Emulator)

## Install

```bash
npm install
```

## Run

Start the Metro bundler and dev server:

```bash
npm start
```

This prints a QR code and a menu of options. From there you can choose a
platform, or use one of the shortcuts below.

### Expo Go (physical device, fastest way to try it)

1. Install the [Expo Go](https://expo.dev/go) app on your iOS or Android
   device.
2. Run `npm start`.
3. Scan the QR code shown in the terminal with the Expo Go app (Android) or
   the system Camera app (iOS).

### iOS Simulator (macOS only, requires Xcode)

```bash
npm run ios
```

This boots the default iOS Simulator and opens the app inside the Expo Go
runtime. No Apple Developer account or native build is required for this
smoke app.

### Android Emulator (requires Android Studio)

1. Create/start an Android Virtual Device (AVD) via Android Studio's Device
   Manager, or run `emulator -avd <name>` from the command line.
2. Run:

   ```bash
   npm run android
   ```

The app will install into the running emulator via Expo Go and launch
automatically.

## Verify boot (smoke check)

Once the app is running you should see:

- A screen with the title "Factory Smoke Test".
- Green text reading `factory-smoke` (this is the element with
  `testID="boot-ok"`).

The whole screen has `testID="home-screen"`. No sign-in, network call, or
environment variable is required to reach this screen — it renders on first
paint.

## Type checking

```bash
npm run typecheck
```

## Project structure

```
.
├── App.tsx        # Root component / home screen (testID="home-screen", "boot-ok")
├── index.ts       # Expo entry point, registers the root component
├── app.json       # Expo app config (name, icons, platform settings)
├── assets/        # App icons and splash images
└── tsconfig.json  # TypeScript config (extends expo/tsconfig.base, strict mode)
```

## Notes for future work

- This is intentionally a bare scaffold. Add screens, navigation, and
  Firebase behind feature flags or lazy imports so the home screen keeps
  rendering even if those pieces aren't configured yet.
- If/when Firebase is added, keep it out of the render path for the home
  screen (no blocking `await` on Firebase init before first paint) and never
  commit service account keys, `google-services.json`, or
  `GoogleService-Info.plist` — use local, gitignored files and secret
  managers instead.
