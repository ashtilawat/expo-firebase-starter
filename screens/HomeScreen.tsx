import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface HomeScreenProps {
  bestScore: number;
  totalCans: number;
  onPlay: () => void;
  onOpenUpgrades: () => void;
}

export function HomeScreen({
  bestScore,
  totalCans,
  onPlay,
  onOpenUpgrades,
}: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} testID="home-screen">
      <View style={styles.container}>
        <Text style={styles.kicker}>THE BREAK ROOM</Text>
        <Text style={styles.title}>BONK SHIFT</Text>
        <Text style={styles.subtitle}>
          Clock in. Headbutt the vending machine. Make cans fall. You have 60
          seconds.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{bestScore}</Text>
            <Text style={styles.statLabel}>Best shift</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{totalCans}</Text>
            <Text style={styles.statLabel}>Cans banked</Text>
          </View>
        </View>

        <Pressable
          testID="play-button"
          onPress={onPlay}
          style={({ pressed }) => [
            styles.playButton,
            pressed && styles.playButtonPressed,
          ]}
        >
          <Text style={styles.playButtonText}>CLOCK IN</Text>
        </Pressable>

        <Pressable
          testID="upgrades-button"
          onPress={onOpenUpgrades}
          style={({ pressed }) => [
            styles.upgradesButton,
            pressed && styles.upgradesButtonPressed,
          ]}
        >
          <Text style={styles.upgradesButtonText}>Upgrades</Text>
        </Pressable>
      </View>
      <StatusBar style="light" />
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 14,
  },
  kicker: {
    color: '#7fd8ff',
    fontWeight: '700',
    letterSpacing: 2,
    fontSize: 13,
  },
  title: {
    fontSize: 40,
    fontWeight: '800',
    color: '#ffcc33',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 15,
    color: '#c7d2dd',
    textAlign: 'center',
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  statBox: {
    backgroundColor: '#1f2c3a',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    minWidth: 110,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
  },
  statLabel: {
    fontSize: 11,
    color: '#8fa3b5',
    marginTop: 2,
  },
  playButton: {
    backgroundColor: '#ffcc33',
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 999,
    marginTop: 8,
  },
  playButtonPressed: {
    backgroundColor: '#e0b52d',
  },
  playButtonText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#16202b',
    letterSpacing: 1,
  },
  upgradesButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  upgradesButtonPressed: {
    opacity: 0.6,
  },
  upgradesButtonText: {
    fontSize: 15,
    color: '#7fd8ff',
    fontWeight: '600',
  },
});
