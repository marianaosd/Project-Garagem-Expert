import { router } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { ActivityIndicator, Button, Card, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VehicleCard } from '../../components/VehicleCard';
import { useFavorites } from '../../context/FavoritesContext';
import { palette } from '../../theme';

export default function FavoritesScreen() {
  const { favorites, ready, storageError } = useFavorites();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="labelMedium" style={styles.eyebrow}>GARAGEM EXPERT · SUA LISTA</Text>
        <Text variant="headlineLarge" style={styles.title}>Favoritos</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Seus carros salvos ficam disponíveis ao fechar e reabrir o app.
        </Text>

        {!!storageError && <Text style={styles.error} accessibilityRole="alert">{storageError}</Text>}

        {!ready ? (
          <ActivityIndicator animating color={palette.primary} style={styles.loader} />
        ) : favorites.length === 0 ? (
          <Card mode="outlined" style={styles.emptyCard}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.emptyTitle}>Nenhum favorito por enquanto</Text>
              <Text variant="bodyMedium" style={styles.subtitle}>
                Toque no coração de um carro para encontrá-lo aqui depois.
              </Text>
              <Button mode="contained" icon="magnify" onPress={() => router.navigate('/')}>
                Explorar carros
              </Button>
            </Card.Content>
          </Card>
        ) : (
          favorites.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onDetails={() => router.push({
                pathname: '/vehicle/[id]',
                params: { id: String(vehicle.id), trim: vehicle.trim },
              })}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.background },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 20, paddingBottom: 32 },
  eyebrow: { color: palette.primary, fontWeight: '800', letterSpacing: 1.1 },
  title: { color: palette.text, fontWeight: '800', marginTop: 6 },
  subtitle: { color: palette.muted, marginTop: 5, marginBottom: 20 },
  error: { color: palette.error, marginBottom: 12, padding: 12, backgroundColor: '#FCEEEE', borderRadius: 8 },
  loader: { marginVertical: 30 },
  emptyCard: { backgroundColor: palette.surface, borderColor: palette.border },
  emptyTitle: { color: palette.text, fontWeight: '700' },
});
