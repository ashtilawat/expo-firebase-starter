import { StyleSheet, Text, View } from 'react-native';

interface ShareCardProps {
  score: number;
  bestScore: number;
}

/**
 * A screenshotable card. There is no native share sheet in this app —
 * taking a screenshot of this card *is* the share action, so the exact
 * two-line share text (testID="share-text") must render legibly on its own.
 */
export function ShareCard({ score, bestScore }: ShareCardProps) {
  const isNewBest = score >= bestScore && score > 0;

  return (
    <View style={styles.card} testID="share-card">
      <Text style={styles.emoji}>🥤👊</Text>
      <Text testID="share-text" style={styles.shareText}>
        {'BONK SHIFT\n'}
        {`I bonked ${score} cans`}
      </Text>
      {isNewBest ? (
        <Text style={styles.badge}>NEW BEST</Text>
      ) : (
        <Text style={styles.bestLine}>Best: {bestScore}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: '#ffcc33',
    borderWidth: 4,
    borderColor: '#16202b',
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 8,
  },
  emoji: {
    fontSize: 40,
  },
  shareText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#16202b',
    textAlign: 'center',
    lineHeight: 28,
  },
  badge: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '800',
    color: '#7a4a00',
    backgroundColor: '#fff3cf',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  bestLine: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '600',
    color: '#4a3900',
  },
});
