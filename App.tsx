import { useCallback, useEffect, useState } from 'react';

import { HomeScreen } from './screens/HomeScreen';
import { ResultScreen } from './screens/ResultScreen';
import { ShiftScreen } from './screens/ShiftScreen';
import { UpgradesScreen } from './screens/UpgradesScreen';
import {
  DEFAULT_GAME_DATA,
  GameData,
  UpgradeKey,
  loadGameData,
  purchaseUpgrade,
  recordShiftResult,
} from './game/storage';

type Screen = 'home' | 'shift' | 'result' | 'upgrades';

export default function App() {
  // Home renders immediately with defaults; persisted data hydrates in the
  // background so cold launch never blocks on storage or network.
  const [screen, setScreen] = useState<Screen>('home');
  const [gameData, setGameData] = useState<GameData>(DEFAULT_GAME_DATA);
  const [lastScore, setLastScore] = useState(0);
  const [shiftRunId, setShiftRunId] = useState(0);

  useEffect(() => {
    let isMounted = true;
    loadGameData().then((data) => {
      if (isMounted) {
        setGameData(data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const handlePlay = useCallback(() => {
    setShiftRunId((id) => id + 1);
    setScreen('shift');
  }, []);

  const handleShiftEnd = useCallback(
    (score: number) => {
      setLastScore(score);
      setScreen('result');
      recordShiftResult(gameData, score).then(setGameData);
    },
    [gameData]
  );

  const handlePurchase = useCallback(
    (key: UpgradeKey) => {
      purchaseUpgrade(gameData, key).then(setGameData);
    },
    [gameData]
  );

  const goHome = useCallback(() => setScreen('home'), []);
  const openUpgrades = useCallback(() => setScreen('upgrades'), []);

  switch (screen) {
    case 'shift':
      return (
        <ShiftScreen
          key={shiftRunId}
          upgrades={gameData.upgrades}
          onShiftEnd={handleShiftEnd}
        />
      );
    case 'result':
      return (
        <ResultScreen
          score={lastScore}
          bestScore={gameData.bestScore}
          onPlayAgain={handlePlay}
          onHome={goHome}
        />
      );
    case 'upgrades':
      return (
        <UpgradesScreen
          totalCans={gameData.totalCans}
          upgrades={gameData.upgrades}
          onPurchase={handlePurchase}
          onBack={goHome}
        />
      );
    case 'home':
    default:
      return (
        <HomeScreen
          bestScore={gameData.bestScore}
          totalCans={gameData.totalCans}
          onPlay={handlePlay}
          onOpenUpgrades={openUpgrades}
        />
      );
  }
}
