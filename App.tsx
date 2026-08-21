import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea} testID="home-screen">
      <View style={styles.container}>
        <Text style={styles.title}>Factory Smoke Test</Text>
        <Text testID="boot-ok" style={styles.status}>
          factory-smoke
        </Text>
        <Text style={styles.subtitle}>
          If you can read this, the app booted successfully.
        </Text>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111',
  },
  status: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0a7d32',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },
});
