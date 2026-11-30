import { ScrollView, StyleSheet } from 'react-native';
import { ActivityIndicator, Card, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationButton } from '../../components/NavigationButton';
import { VehicleCard } from '../../components/VehicleCard';
import { useFavorites } from '../../context/FavoritesContext';
import { palette } from '../../theme';

export default function FavoritesScreen() {
  const { favorites, ready, storageError } = useFavorites();

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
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
              <NavigationButton href="/" label="Explorar carros" mode="contained" />
            </Card.Content>
          </Card>
        ) : (
          favorites.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.background },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 20, paddingBottom: 32 },
  subtitle: { color: palette.muted, marginTop: 5, marginBottom: 20 },
  error: { color: palette.error, marginBottom: 12, padding: 12, backgroundColor: '#FCEEEE', borderRadius: 8 },
  loader: { marginVertical: 30 },
  emptyCard: { backgroundColor: palette.surface, borderColor: palette.border },
  emptyTitle: { color: palette.text, fontWeight: '700' },
});
