import { useEffect, useRef, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { VendingMachine } from '../components/VendingMachine';
import {
  UpgradesState,
  bonk,
  createInitialShiftState,
  endShift,
} from '../game/engine';

interface ShiftScreenProps {
  upgrades: UpgradesState;
  onShiftEnd: (score: number) => void;
}

const TICK_MS = 100;
const COMBO_LABEL_MS = 1500;
const DROP_FLASH_MS = 150;

export function ShiftScreen({ upgrades, onShiftEnd }: ShiftScreenProps) {
  const [shiftState, setShiftState] = useState(createInitialShiftState);
  const [comboVisible, setComboVisible] = useState(false);
  const [justDropped, setJustDropped] = useState(false);

  const startedAtRef = useRef(Date.now());
  const endReportedRef = useRef(false);
  const comboTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const elapsedSeconds = () => (Date.now() - startedAtRef.current) / 1000;

  useEffect(() => {
    const interval = setInterval(() => {
      setShiftState((prev) => {
        if (prev.ended) {
          return prev;
        }
        const timeLeft = Math.max(0, 60 - elapsedSeconds());
        if (timeLeft <= 0) {
          return { ...prev, timeLeft: 0, ended: true };
        }
        return { ...prev, timeLeft };
      });
    }, TICK_MS);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (shiftState.ended && !endReportedRef.current) {
      endReportedRef.current = true;
      onShiftEnd(shiftState.score);
    }
  }, [shiftState.ended, shiftState.score, onShiftEnd]);

  useEffect(() => {
    return () => {
      if (comboTimeoutRef.current) clearTimeout(comboTimeoutRef.current);
      if (dropTimeoutRef.current) clearTimeout(dropTimeoutRef.current);
    };
  }, []);

  const handleBonk = () => {
    if (shiftState.ended) {
      return;
    }
    const result = bonk(shiftState, upgrades, elapsedSeconds());
    setShiftState(result.state);

    if (result.dropped) {
      setJustDropped(true);
      if (dropTimeoutRef.current) clearTimeout(dropTimeoutRef.current);
      dropTimeoutRef.current = setTimeout(
        () => setJustDropped(false),
        DROP_FLASH_MS
      );
    }

    if (result.state.comboTriggered) {
      setComboVisible(true);
      if (comboTimeoutRef.current) clearTimeout(comboTimeoutRef.current);
      comboTimeoutRef.current = setTimeout(
        () => setComboVisible(false),
        COMBO_LABEL_MS
      );
    }
  };

  const handleClockOut = () => {
    setShiftState((prev) => endShift(prev));
  };

  return (
    <SafeAreaView style={styles.safeArea} testID="shift-screen">
      <View style={styles.container}>
        <View style={styles.hud}>
          <View style={styles.hudBox}>
            <Text style={styles.hudLabel}>SCORE</Text>
            <Text testID="score-count" style={styles.hudValue}>
              {shiftState.score}
            </Text>
          </View>
          <View style={styles.hudBox}>
            <Text style={styles.hudLabel}>TIME LEFT</Text>
            <Text testID="shift-timer" style={styles.hudValue}>
              {Math.ceil(shiftState.timeLeft)}s
            </Text>
          </View>
        </View>

        <Text
          testID="combo-label"
          style={[styles.comboLabel, !comboVisible && styles.hiddenLabel]}
        >
          {comboVisible ? 'COMBO!' : ''}
        </Text>

        <VendingMachine
          canHp={shiftState.canHp}
          cansInTray={shiftState.score}
          justDropped={justDropped}
        />

        <Pressable
          testID="bonk-button"
          onPress={handleBonk}
          disabled={shiftState.ended}
          style={({ pressed }) => [
            styles.bonkButton,
            pressed && styles.bonkButtonPressed,
          ]}
        >
          <Text style={styles.bonkButtonText}>BONK</Text>
        </Pressable>

        <Pressable
          testID="clock-out-button"
          onPress={handleClockOut}
          style={({ pressed }) => [
            styles.clockOutButton,
            pressed && styles.clockOutButtonPressed,
          ]}
        >
          <Text style={styles.clockOutButtonText}>Clock Out</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#16202b',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 12,
  },
  hud: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  hudBox: {
    backgroundColor: '#1f2c3a',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    minWidth: 120,
  },
  hudLabel: {
    fontSize: 10,
    color: '#8fa3b5',
    fontWeight: '700',
    letterSpacing: 1,
  },
  hudValue: {
    fontSize: 26,
    color: '#fff',
    fontWeight: '800',
  },
  comboLabel: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '800',
    color: '#ff5c5c',
    minHeight: 22,
  },
  hiddenLabel: {
    opacity: 0,
  },
  bonkButton: {
    backgroundColor: '#ffcc33',
    borderRadius: 999,
    paddingVertical: 22,
    alignItems: 'center',
    marginTop: 8,
  },
  bonkButtonPressed: {
    backgroundColor: '#e0b52d',
  },
  bonkButtonText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#16202b',
    letterSpacing: 2,
  },
  clockOutButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  clockOutButtonPressed: {
    opacity: 0.6,
  },
  clockOutButtonText: {
    color: '#c7d2dd',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
