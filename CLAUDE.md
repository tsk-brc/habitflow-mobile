# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start                                 # Start the Expo dev server (open it in Expo Go)
npm run check                             # Lint, format check, type check, Expo version check, and tests
npm test                                  # Run all tests
npx jest src/utils/__tests__/date.test.ts # Run a single test file
npm test -- --coverage                    # Run tests with coverage (report in coverage/index.html)
npm run lint                              # ESLint
npm run format                            # Format with Prettier
npm run typecheck                         # tsc --noEmit
npx expo install <package>                # Add a package whose version the Expo SDK decides
npx expo install --fix                    # Align SDK-managed packages with the installed Expo SDK
```

`npm run check` runs `expo install --check`, which fetches the expected versions from Expo's API. It needs network access, and it can start failing when Expo releases a patch for the SDK; run `npx expo install --fix` then. CI runs the same checks (tests in the `test` job, the rest in the `lint` job), and the `lint` job also runs `npx expo-doctor` and `npm audit --audit-level=high`.

## Architecture

Expo SDK 58 app with Expo Router, Zustand, and AsyncStorage. All data stays on the device; there is no server or authentication.

### Screens (`app/`)

- `_layout.tsx` — root Stack. Calls the store's `init()` to load data from AsyncStorage.
- `(tabs)/index.tsx` — Today. Tapping a habit toggles today's log.
- `(tabs)/stats.tsx` — 7-day and 30-day completion rates, streaks, and the last 7 days per habit.
- `habit/new.tsx`, `habit/[id].tsx` — modals to add a habit, and to edit or delete one. Both use `src/components/HabitForm.tsx`.

### State and Selectors

- `src/store/habitStore.ts` holds only state (`habits`, `logs`, `initialized`) and actions. Each action that changes data updates the state, then saves the changed arrays with `saveJSON` without awaiting it.
- Derived values (done or not, completion rate, streak) go in `src/utils/selectors.ts` as pure functions of `logs`, not in the store.
- Dates are `"YYYY-MM-DD"` strings (`DateString`) in the device's time zone; helpers are in `src/utils/date.ts`.

### AsyncStorage

| Key                | Value                                                                                                      |
| ------------------ | ---------------------------------------------------------------------------------------------------------- |
| `habitflow:habits` | `Habit[]`: `id` (uuid v4), `name`, `emoji`, `color` (one of `HABIT_COLORS`), `createdAt` (ISO 8601 string) |
| `habitflow:logs`   | `HabitLog[]`: `habitId`, `date` (`DateString`), `done`                                                     |

- `toggleLog` flips `done` on an existing log instead of removing it, so logs with `done: false` exist. Check `done`, not just whether a log exists.
- `deleteHabit` also removes the habit's logs.
- There is no schema version or migration. When changing the shape, keep data saved by older versions readable.

## Key Patterns

- Never parse a `DateString` with `new Date('YYYY-MM-DD')`: it is read as UTC midnight, which is the previous day west of UTC. Use `parseDate`. Jest runs with `TZ=America/Los_Angeles` so that this mistake fails tests.
- Add packages whose version the Expo SDK decides (`expo-*`, `react`, `react-native-*`, `jest`, `typescript`, and so on) with `npx expo install`, not `npm install`. It can put dev tools in `dependencies` even with `-- --save-dev`, so check `package.json` and move them to `devDependencies`. Also add the package to the `ignore` list in `.github/dependabot.yml`.
- An ESM-only dependency must be added to `transformIgnorePatterns` in `jest.config.js`, as `uuid` is.
- TypeScript 6 loads only the global types listed in `compilerOptions.types` in `tsconfig.json`.
- Import from `src/` with the `@/` alias (`@/store/habitStore`).
- Direct pushes to `main` are blocked; changes go through a PR. The CI job names `lint` and `test` are required status checks in the `main` ruleset, so renaming a job blocks merging until the ruleset is updated.
- Prettier uses single quotes and a print width of 100. ESLint uses the flat config of `eslint-config-expo`.
