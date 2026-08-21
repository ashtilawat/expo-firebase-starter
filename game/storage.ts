/**
 * Bonk Shift - AsyncStorage persistence.
 *
 * Offline only: everything lives on-device. No network, no accounts.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  DEFAULT_UPGRADES,
  HARDER_HEAD_COST,
  LUCKY_SLOT_COST,
  UpgradesState,
  canAffordUpgrade,
} from './engine';

const KEYS = {
  bestScore: 'bestScore',
  totalCans: 'totalCans',
  upgrades: 'upgrades',
} as const;

export interface GameData {
  bestScore: number;
  totalCans: number;
  upgrades: UpgradesState;
}

export const DEFAULT_GAME_DATA: GameData = {
  bestScore: 0,
  totalCans: 0,
  upgrades: DEFAULT_UPGRADES,
};

function parseNumber(raw: string | null, fallback: number): number {
  if (raw === null) {
    return fallback;
  }
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function parseUpgrades(raw: string | null): UpgradesState {
  if (raw === null) {
    return DEFAULT_UPGRADES;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<UpgradesState>;
    return {
      harderHead: parsed.harderHead === true,
      luckySlot: parsed.luckySlot === true,
    };
  } catch {
    return DEFAULT_UPGRADES;
  }
}

export async function loadGameData(): Promise<GameData> {
  try {
    const [[, bestScoreRaw], [, totalCansRaw], [, upgradesRaw]] =
      await AsyncStorage.multiGet([
        KEYS.bestScore,
        KEYS.totalCans,
        KEYS.upgrades,
      ]);
    return {
      bestScore: parseNumber(bestScoreRaw, DEFAULT_GAME_DATA.bestScore),
      totalCans: parseNumber(totalCansRaw, DEFAULT_GAME_DATA.totalCans),
      upgrades: parseUpgrades(upgradesRaw),
    };
  } catch {
    return DEFAULT_GAME_DATA;
  }
}

async function saveBestScore(bestScore: number): Promise<void> {
  await AsyncStorage.setItem(KEYS.bestScore, String(bestScore));
}

async function saveTotalCans(totalCans: number): Promise<void> {
  await AsyncStorage.setItem(KEYS.totalCans, String(totalCans));
}

async function saveUpgrades(upgrades: UpgradesState): Promise<void> {
  await AsyncStorage.setItem(KEYS.upgrades, JSON.stringify(upgrades));
}

/**
 * Record the end of a shift: bank the cans earned and update the best score.
 * Returns the updated game data.
 */
export async function recordShiftResult(
  current: GameData,
  shiftScore: number
): Promise<GameData> {
  const totalCans = current.totalCans + shiftScore;
  const bestScore = Math.max(current.bestScore, shiftScore);
  await Promise.all([saveTotalCans(totalCans), saveBestScore(bestScore)]);
  return { ...current, totalCans, bestScore };
}

export type UpgradeKey = keyof UpgradesState;

const UPGRADE_COSTS: Record<UpgradeKey, number> = {
  harderHead: HARDER_HEAD_COST,
  luckySlot: LUCKY_SLOT_COST,
};

/**
 * Attempt to purchase an upgrade. Insufficient funds or already-owned is a
 * no-op that returns the unchanged data.
 */
export async function purchaseUpgrade(
  current: GameData,
  key: UpgradeKey
): Promise<GameData> {
  const cost = UPGRADE_COSTS[key];
  if (current.upgrades[key] || !canAffordUpgrade(current.totalCans, cost)) {
    return current;
  }
  const totalCans = current.totalCans - cost;
  const upgrades: UpgradesState = { ...current.upgrades, [key]: true };
  await Promise.all([saveTotalCans(totalCans), saveUpgrades(upgrades)]);
  return { ...current, totalCans, upgrades };
}
