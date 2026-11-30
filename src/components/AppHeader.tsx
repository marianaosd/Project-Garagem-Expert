import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { palette } from '../theme';

export function AppHeader({ title }: { title: string }) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.header}>
      <View style={styles.content}>
        <Link href="/" style={styles.brand} accessibilityLabel="Garagem Expert, ir para Explorar">
          Garagem Expert
        </Link>
        <Text variant="titleMedium" style={styles.title} numberOfLines={1}>{title}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: palette.surface, borderBottomWidth: 1, borderBottomColor: palette.border },
  content: {
    width: '100%',
    maxWidth: 760,
    minHeight: 60,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    gap: 16,
  },
  brand: { color: palette.primary, fontSize: 20, fontWeight: '800', paddingVertical: 12 },
  title: { color: '#000000', fontWeight: '700', textAlign: 'right', flexShrink: 1 },
});
