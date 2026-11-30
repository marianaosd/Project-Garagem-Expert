import { Link, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Chip, Divider, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getVehicleById, type Vehicle } from '../../api/fuelEconomy';
import { FilledHeartIcon, HeartIcon } from '../../components/AppIcons';
import { NavigationButton } from '../../components/NavigationButton';
import { useFavorites } from '../../context/FavoritesContext';
import { palette } from '../../theme';
import { displayValue, economyUnit } from '../../utils/format';

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <Divider />
      <View style={styles.detailRow}>
        <Text variant="bodyMedium" style={styles.detailLabel}>{label}</Text>
        <Text variant="bodyMedium" style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function VehicleDetailScreen() {
  const { id, trim } = useLocalSearchParams<{ id: string; trim?: string }>();
  const numericId = Number(id);
  const { favorites, isFavorite, toggleFavorite, ready } = useFavorites();
  const cached = favorites.find((item) => item.id === numericId);
  const [vehicle, setVehicle] = useState<Vehicle | null>(cached ?? null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const favorite = vehicle !== null && isFavorite(vehicle.id);

  useEffect(() => {
    let active = true;
    getVehicleById(numericId, trim || cached?.trim)
      .then((result) => {
        if (active) setVehicle(result);
      })
      .catch((cause) => {
        if (!active) return;
        setVehicle(cached ?? null);
        setError(cached
          ? 'Sem conexão com a API. Exibindo a ficha salva nos favoritos.'
          : cause instanceof Error ? cause.message : 'Não foi possível carregar este carro.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [numericId, trim, cached, retry]);

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.back}>
          {router.canGoBack() ? (
            <Button onPress={() => router.back()}>Voltar</Button>
          ) : (
            <NavigationButton href="/" label="Explorar carros" />
          )}
        </View>
        {loading && <ActivityIndicator animating color={palette.primary} style={styles.loader} />}
        {!!error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}

        {vehicle ? (
          <Card mode="outlined" style={styles.card}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.title}>
                {vehicle.year} {vehicle.make} {vehicle.model}
              </Text>
              <Text variant="bodyMedium" style={styles.subtitle}>{vehicle.trim}</Text>
              <Chip compact style={styles.chip} textStyle={styles.chipText}>
                {vehicle.fuelType || 'Combustível não informado'}
              </Chip>

              <Text variant="titleMedium" style={styles.sectionTitle}>Consumo</Text>
              <DetailRow label="Cidade" value={displayValue(vehicle.cityMpg, economyUnit(vehicle))} />
              <DetailRow label="Estrada" value={displayValue(vehicle.highwayMpg, economyUnit(vehicle))} />
              <DetailRow label="Combinado" value={displayValue(vehicle.combinedMpg, economyUnit(vehicle))} />

              <Text variant="titleMedium" style={styles.sectionTitle}>Características</Text>
              <DetailRow label="Combustível" value={displayValue(vehicle.fuelType)} />
              <DetailRow label="Transmissão" value={displayValue(vehicle.transmission)} />
              <DetailRow label="Cilindros" value={displayValue(vehicle.cylinders)} />
              <DetailRow label="Cilindrada" value={displayValue(vehicle.displacement, ' L')} />

              <Button
                mode={favorite ? 'contained-tonal' : 'contained'}
                icon={favorite ? FilledHeartIcon : HeartIcon}
                onPress={() => toggleFavorite(vehicle)}
                disabled={!ready}
                style={styles.favoriteButton}
              >
                {favorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
              </Button>
            </Card.Content>
          </Card>
        ) : !loading ? (
          <Button mode="contained" onPress={() => {
            setLoading(true);
            setError('');
            setRetry((current) => current + 1);
          }}>
            Tentar novamente
          </Button>
        ) : null}

        <Text variant="bodySmall" style={styles.source}>
          Fonte: <Link href="https://www.fueleconomy.gov/feg/ws/" style={styles.sourceLink}>FuelEconomy.gov</Link>
          {' (EPA, EUA). Valores para o mercado americano; não representam preço ou oferta de venda.'}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.background },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 20, paddingTop: 8, paddingBottom: 32 },
  back: { alignSelf: 'flex-start', marginBottom: 8 },
  loader: { marginBottom: 18 },
  error: { color: palette.error, marginBottom: 14, padding: 12, backgroundColor: '#FCEEEE', borderRadius: 8 },
  card: { backgroundColor: palette.surface, borderColor: palette.border },
  title: { color: palette.text, fontWeight: '800', marginTop: 7 },
  subtitle: { color: palette.muted, marginTop: 4 },
  chip: { alignSelf: 'flex-start', marginTop: 14, backgroundColor: palette.primarySoft },
  chipText: { color: palette.primary },
  sectionTitle: { color: palette.text, fontWeight: '800', marginTop: 26, marginBottom: 8 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 12 },
  detailLabel: { color: palette.muted, flex: 1 },
  detailValue: { color: palette.text, flex: 1, textAlign: 'right', fontWeight: '600' },
  favoriteButton: { marginTop: 24 },
  source: { color: palette.muted, marginTop: 18, lineHeight: 18 },
  sourceLink: { color: palette.primary, textDecorationLine: 'underline' },
});
