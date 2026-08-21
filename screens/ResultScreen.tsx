import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { ShareCard } from '../components/ShareCard';

interface ResultScreenProps {
  score: number;
  bestScore: number;
  onPlayAgain: () => void;
  onHome: () => void;
}

export function ResultScreen({
  score,
  bestScore,
  onPlayAgain,
  onHome,
}: ResultScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} testID="result-screen">
      <View style={styles.container}>
        <Text style={styles.title}>SHIFT OVER</Text>
        <Text style={styles.subtitle}>Screenshot your card to brag.</Text>

        <ShareCard score={score} bestScore={bestScore} />

        <Pressable
          testID="play-again-button"
          onPress={onPlayAgain}
          style={({ pressed }) => [
            styles.playAgainButton,
            pressed && styles.playAgainButtonPressed,
          ]}
        >
          <Text style={styles.playAgainButtonText}>PLAY AGAIN</Text>
        </Pressable>

        <Pressable
          testID="home-button"
          onPress={onHome}
          style={({ pressed }) => [
            styles.homeButton,
            pressed && styles.homeButtonPressed,
          ]}
        >
          <Text style={styles.homeButtonText}>Home</Text>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 14,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffcc33',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: '#c7d2dd',
    marginBottom: 8,
  },
  playAgainButton: {
    backgroundColor: '#ffcc33',
    paddingVertical: 18,
    paddingHorizontal: 48,
    borderRadius: 999,
    marginTop: 12,
    width: '100%',
    alignItems: 'center',
  },
  playAgainButtonPressed: {
    backgroundColor: '#e0b52d',
  },
  playAgainButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#16202b',
    letterSpacing: 1,
  },
  homeButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  homeButtonPressed: {
    opacity: 0.6,
  },
  homeButtonText: {
    fontSize: 15,
    color: '#7fd8ff',
    fontWeight: '600',
  },
});
