# Bonk Shift

A 60-second silly-job arcade game for iOS/Android, built with Expo + React
Native + TypeScript.

**Setting:** the break-room vending machine. **Activity:** one 60-second
shift. **Mechanism:** tap to headbutt the machine until cans fall. Score is
the number of cans you drop before the clock runs out. It's entirely
offline — no accounts, no ads, no network calls, no gacha.

## How it plays

1. **Home** — tap **CLOCK IN** to start a shift, or check **Upgrades**.
2. **Shift (60s)** — tap **BONK** to hit the can loaded in the machine.
   - Base can HP is 3; each bonk does 1 HP of damage (2 with the Harder
     Head upgrade).
   - When a can's HP hits 0 it drops into the tray, your score goes up,
     and the next can is loaded at full HP immediately.
   - Drop 3 cans within 2 seconds (first-to-third) and you'll see a
     `COMBO!` label (bragging rights only — no bonus points).
   - Tap **Clock Out** to end the shift early, or let the 60s timer run
     out.
3. **Result** — see your score on a screenshotable share card. Take a
   screenshot to share it — there's no share sheet, no export, the
   screenshot *is* the share action. From here, **Play Again** for
   another shift or go **Home**.
4. **Upgrades** — spend banked cans (cans earned across every shift) on:
   - **Harder Head** (10 cans): bonks deal 2 HP instead of 1.
   - **Lucky Slot** (25 cans): 25% chance a drop counts as 2 cans.

All progress (`bestScore`, `totalCans`, owned upgrades) is persisted
on-device with `@react-native-async-storage/async-storage` and survives
relaunch. There is no login, paywall, or onboarding blocking the home
screen — it renders on first paint with no environment or network
dependency.

## Project structure

```
.
├── App.tsx                    # Screen state machine (home/shift/result/upgrades)
├── game/
│   ├── engine.ts               # Pure TS game rules: HP, scoring, timer, combo
│   └── storage.ts              # AsyncStorage persistence (best score, cans, upgrades)
├── screens/
│   ├── HomeScreen.tsx
│   ├── ShiftScreen.tsx
│   ├── ResultScreen.tsx
│   └── UpgradesScreen.tsx
├── components/
│   ├── VendingMachine.tsx      # The can/machine visual used on the shift screen
│   └── ShareCard.tsx           # Screenshotable result card
├── index.ts                    # Expo entry point, registers the root component
├── app.json                    # Expo app config (portrait-locked)
└── tsconfig.json                # TypeScript config (strict mode)
```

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

### Android Emulator (requires Android Studio)

1. Create/start an Android Virtual Device (AVD) via Android Studio's Device
   Manager, or run `emulator -avd <name>` from the command line.
2. Run:

   ```bash
   npm run android
   ```

## Type checking

```bash
npm run typecheck
```

## Automated smoke path

The following `testID`s are wired up for scripted UI testing:

- `home-screen`, `play-button`, `upgrades-button`
- `shift-screen`, `bonk-button`, `score-count`, `shift-timer`,
  `combo-label`, `clock-out-button`, `can-drop`
- `result-screen`, `share-card`, `share-text`, `play-again-button`,
  `home-button`
- `upgrades-screen`, `upgrade-harder-head`, `upgrade-lucky-slot`,
  `upgrade-back`, `cans-bank`

A minimal happy path: launch → `home-screen` → tap `play-button` →
`shift-screen` → tap `bonk-button` 8 times → `score-count` > 0 → tap
`clock-out-button` → `result-screen` with `share-card` visible → tap
`play-again-button` (back to `shift-screen`) or `home-button` (back to
`home-screen`).
