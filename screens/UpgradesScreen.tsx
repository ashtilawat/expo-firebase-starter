import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import {
  HARDER_HEAD_COST,
  LUCKY_SLOT_COST,
  UpgradesState,
  canAffordUpgrade,
} from '../game/engine';
import { UpgradeKey } from '../game/storage';

interface UpgradesScreenProps {
  totalCans: number;
  upgrades: UpgradesState;
  onPurchase: (key: UpgradeKey) => void;
  onBack: () => void;
}

export function UpgradesScreen({
  totalCans,
  upgrades,
  onPurchase,
  onBack,
}: UpgradesScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} testID="upgrades-screen">
      <View style={styles.container}>
        <Text style={styles.title}>UPGRADES</Text>

        <View style={styles.bankBox}>
          <Text style={styles.bankLabel}>CANS IN THE BANK</Text>
          <Text testID="cans-bank" style={styles.bankValue}>
            {totalCans}
          </Text>
        </View>

        <UpgradeRow
          testID="upgrade-harder-head"
          title="Harder Head"
          description="Deal 2 HP per bonk instead of 1."
          cost={HARDER_HEAD_COST}
          owned={upgrades.harderHead}
          affordable={canAffordUpgrade(totalCans, HARDER_HEAD_COST)}
          onPress={() => onPurchase('harderHead')}
        />

        <UpgradeRow
          testID="upgrade-lucky-slot"
          title="Lucky Slot"
          description="25% chance a drop counts double."
          cost={LUCKY_SLOT_COST}
          owned={upgrades.luckySlot}
          affordable={canAffordUpgrade(totalCans, LUCKY_SLOT_COST)}
          onPress={() => onPurchase('luckySlot')}
        />

        <Pressable
          testID="upgrade-back"
          onPress={onBack}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
        >
          <Text style={styles.backButtonText}>Back to Home</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

interface UpgradeRowProps {
  testID: string;
  title: string;
  description: string;
  cost: number;
  owned: boolean;
  affordable: boolean;
  onPress: () => void;
}

function UpgradeRow({
  testID,
  title,
  description,
  cost,
  owned,
  affordable,
  onPress,
}: UpgradeRowProps) {
  const disabled = owned || !affordable;
  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.upgradeRow,
        disabled && styles.upgradeRowDisabled,
        pressed && !disabled && styles.upgradeRowPressed,
      ]}
    >
      <View style={styles.upgradeInfo}>
        <Text style={styles.upgradeTitle}>{title}</Text>
        <Text style={styles.upgradeDescription}>{description}</Text>
      </View>
      <Text style={styles.upgradeCost}>
        {owned ? 'OWNED' : `${cost} cans`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#16202b',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#ffcc33',
    letterSpacing: 1,
  },
  bankBox: {
    backgroundColor: '#1f2c3a',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  bankLabel: {
    fontSize: 11,
    color: '#8fa3b5',
    fontWeight: '700',
    letterSpacing: 1,
  },
  bankValue: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '800',
    marginTop: 2,
  },
  upgradeRow: {
    backgroundColor: '#1f2c3a',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  upgradeRowPressed: {
    backgroundColor: '#28394a',
  },
  upgradeRowDisabled: {
    opacity: 0.55,
  },
  upgradeInfo: {
    flex: 1,
    marginRight: 12,
    gap: 2,
  },
  upgradeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  upgradeDescription: {
    fontSize: 12,
    color: '#8fa3b5',
  },
  upgradeCost: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffcc33',
  },
  backButton: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingVertical: 16,
  },
  backButtonPressed: {
    opacity: 0.6,
  },
  backButtonText: {
    fontSize: 15,
    color: '#7fd8ff',
    fontWeight: '600',
  },
});
