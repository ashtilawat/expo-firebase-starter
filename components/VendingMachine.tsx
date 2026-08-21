import { StyleSheet, Text, View } from 'react-native';

import { BASE_CAN_HP } from '../game/engine';

interface VendingMachineProps {
  /** Remaining HP on the can currently loaded in the machine. */
  canHp: number;
  /** Total cans dropped into the tray so far this shift. */
  cansInTray: number;
  /** True for a brief moment right after a can drops, for a little punch. */
  justDropped: boolean;
}

const MAX_TRAY_ICONS = 8;

export function VendingMachine({
  canHp,
  cansInTray,
  justDropped,
}: VendingMachineProps) {
  const pips = Array.from({ length: BASE_CAN_HP }, (_, index) => index < canHp);
  const trayCount = Math.min(cansInTray, MAX_TRAY_ICONS);

  return (
    <View style={styles.machine}>
      <View style={styles.marquee}>
        <Text style={styles.marqueeText}>BREAK ROOM VENDOR</Text>
      </View>
      <View
        style={[styles.canSlot, justDropped && styles.canSlotFlash]}
        testID="vending-can-slot"
      >
        <Text style={styles.canEmoji}>🥤</Text>
        <View style={styles.pipRow}>
          {pips.map((filled, index) => (
            <View
              key={index}
              style={[styles.pip, filled ? styles.pipFilled : styles.pipEmpty]}
            />
          ))}
        </View>
      </View>
      <View style={styles.tray} testID="can-drop">
        <Text style={styles.trayLabel}>DROP TRAY</Text>
        <View style={styles.trayRow}>
          {trayCount === 0 ? (
            <Text style={styles.trayEmpty}>empty</Text>
          ) : (
            Array.from({ length: trayCount }, (_, index) => (
              <Text key={index} style={styles.trayCan}>
                🥫
              </Text>
            ))
          )}
          {cansInTray > MAX_TRAY_ICONS ? (
            <Text style={styles.trayMore}>+{cansInTray - MAX_TRAY_ICONS}</Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  machine: {
    width: '100%',
    borderRadius: 16,
    backgroundColor: '#2b3a4a',
    borderWidth: 4,
    borderColor: '#16202b',
    padding: 12,
    gap: 10,
  },
  marquee: {
    backgroundColor: '#0f1720',
    borderRadius: 8,
    paddingVertical: 6,
    alignItems: 'center',
  },
  marqueeText: {
    color: '#7fd8ff',
    fontWeight: '700',
    letterSpacing: 1,
    fontSize: 12,
  },
  canSlot: {
    backgroundColor: '#101820',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    gap: 10,
  },
  canSlotFlash: {
    backgroundColor: '#1d3a24',
  },
  canEmoji: {
    fontSize: 56,
  },
  pipRow: {
    flexDirection: 'row',
    gap: 6,
  },
  pip: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  pipFilled: {
    backgroundColor: '#ffcc33',
  },
  pipEmpty: {
    backgroundColor: '#3b4a58',
  },
  tray: {
    backgroundColor: '#101820',
    borderRadius: 12,
    padding: 10,
    minHeight: 56,
    gap: 6,
  },
  trayLabel: {
    color: '#7f8fa0',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  trayRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    alignItems: 'center',
  },
  trayEmpty: {
    color: '#4c5b6b',
    fontSize: 12,
  },
  trayCan: {
    fontSize: 20,
  },
  trayMore: {
    color: '#7f8fa0',
    fontWeight: '700',
    marginLeft: 4,
  },
});
