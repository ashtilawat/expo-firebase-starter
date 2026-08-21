/**
 * Bonk Shift - pure game engine.
 *
 * No React, no I/O, no timers. Deterministic aside from the single
 * luckySlot roll, which is injected as an `rng` function so callers
 * (and tests) can control it.
 */

export const SHIFT_DURATION_SECONDS = 60;
export const BASE_CAN_HP = 3;
export const HARDER_HEAD_DAMAGE = 2;
export const BASE_DAMAGE = 1;
export const LUCKY_SLOT_CHANCE = 0.25;
export const LUCKY_SLOT_BONUS_SCORE = 2;
export const BASE_DROP_SCORE = 1;
export const COMBO_DROP_COUNT = 3;
export const COMBO_WINDOW_SECONDS = 2.0;

export const HARDER_HEAD_COST = 10;
export const LUCKY_SLOT_COST = 25;

export interface UpgradesState {
  harderHead: boolean;
  luckySlot: boolean;
}

export const DEFAULT_UPGRADES: UpgradesState = {
  harderHead: false,
  luckySlot: false,
};

export interface ShiftState {
  /** Remaining HP on the can currently in the machine. */
  canHp: number;
  /** Cans successfully dropped this shift (the score). */
  score: number;
  /** Seconds remaining in the 60s shift. Never goes below 0. */
  timeLeft: number;
  /** Whether the shift has ended (timer hit 0 or clocked out). */
  ended: boolean;
  /** Elapsed-time timestamps (seconds since shift start) of the last few drops, used for combo detection. */
  recentDropTimes: number[];
  /** True for the tick immediately after a combo is triggered; caller is responsible for clearing it. */
  comboTriggered: boolean;
}

export function createInitialShiftState(): ShiftState {
  return {
    canHp: BASE_CAN_HP,
    score: 0,
    timeLeft: SHIFT_DURATION_SECONDS,
    ended: false,
    recentDropTimes: [],
    comboTriggered: false,
  };
}

export interface BonkResult {
  state: ShiftState;
  /** True if this tap caused the current can to drop. */
  dropped: boolean;
  /** True if this drop was a lucky (2x) drop. */
  wasLucky: boolean;
  /** Points earned from this tap (0 unless dropped). */
  scoreGained: number;
}

/**
 * Apply a single bonk-button tap.
 *
 * @param state current shift state
 * @param upgrades owned upgrades, which affect damage and drop scoring
 * @param elapsedSeconds seconds elapsed since the shift started, used for combo timing
 * @param rng random source in [0, 1); only consulted when luckySlot is owned
 */
export function bonk(
  state: ShiftState,
  upgrades: UpgradesState,
  elapsedSeconds: number,
  rng: () => number = Math.random
): BonkResult {
  if (state.ended) {
    return { state, dropped: false, wasLucky: false, scoreGained: 0 };
  }

  const damage = upgrades.harderHead ? HARDER_HEAD_DAMAGE : BASE_DAMAGE;
  const nextHp = state.canHp - damage;

  if (nextHp > 0) {
    return {
      state: { ...state, canHp: nextHp },
      dropped: false,
      wasLucky: false,
      scoreGained: 0,
    };
  }

  const wasLucky = upgrades.luckySlot && rng() < LUCKY_SLOT_CHANCE;
  const scoreGained = wasLucky ? LUCKY_SLOT_BONUS_SCORE : BASE_DROP_SCORE;

  const recentDropTimes = [...state.recentDropTimes, elapsedSeconds].slice(
    -COMBO_DROP_COUNT
  );
  const comboTriggered =
    recentDropTimes.length === COMBO_DROP_COUNT &&
    recentDropTimes[COMBO_DROP_COUNT - 1] - recentDropTimes[0] <=
      COMBO_WINDOW_SECONDS;

  return {
    state: {
      ...state,
      canHp: BASE_CAN_HP,
      score: state.score + scoreGained,
      recentDropTimes,
      comboTriggered,
    },
    dropped: true,
    wasLucky,
    scoreGained,
  };
}

/** Advance the shift clock by `deltaSeconds`. Ends the shift when time runs out. */
export function tick(state: ShiftState, deltaSeconds: number): ShiftState {
  if (state.ended) {
    return state;
  }
  const timeLeft = Math.max(0, state.timeLeft - deltaSeconds);
  return {
    ...state,
    timeLeft,
    ended: timeLeft <= 0,
  };
}

/** End the shift immediately (clock-out-button or timer expiry). */
export function endShift(state: ShiftState): ShiftState {
  if (state.ended) {
    return state;
  }
  return { ...state, ended: true, timeLeft: 0 };
}

export function canAffordUpgrade(totalCans: number, cost: number): boolean {
  return totalCans >= cost;
}
