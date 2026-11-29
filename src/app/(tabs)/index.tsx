import { router } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getVehicles, type Vehicle } from '../../api/fuelEconomy';
import { ComparisonCard } from '../../components/ComparisonCard';
import { VehicleCard } from '../../components/VehicleCard';
import { useFavorites } from '../../context/FavoritesContext';
import { palette } from '../../theme';

type SearchQuery = { year: string; make: string; model: string };
const initialQuery: SearchQuery = { year: '2024', make: 'Ford', model: 'Mustang' };

export default function ExploreScreen() {
  const [query, setQuery] = useState(initialQuery);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const requestId = useRef(0);
  const { storageError } = useFavorites();

  const search = useCallback(async (nextQuery: SearchQuery) => {
    const year = Number(nextQuery.year);
    if (!Number.isInteger(year) || year < 1984 || year > 2100) {
      setError('Informe um ano válido a partir de 1984.');
      return;
    }
    if (!nextQuery.make.trim() || !nextQuery.model.trim()) {
      setError('Preencha a marca e o modelo.');
      return;
    }

    const currentRequest = ++requestId.current;
    setLoading(true);
    setError('');
    setNotice('');
    setVehicles([]);
    setSelectedIds([]);

    try {
      const results = await getVehicles(year, nextQuery.make.trim(), nextQuery.model.trim());
      if (currentRequest !== requestId.current) return;
      setVehicles(results);
      if (results.length === 0) setNotice('Nenhum carro encontrado. Confira a grafia ou tente outro ano.');
    } catch (cause) {
      if (currentRequest !== requestId.current) return;
      setError(cause instanceof Error ? cause.message : 'Não foi possível consultar a API.');
    } finally {
      if (currentRequest === requestId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (active) return search(initialQuery);
    });
    return () => { active = false; requestId.current += 1; };
  }, [search]);

  function toggleCompare(id: number) {
    setNotice('');
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
    } else if (selectedIds.length === 2) {
      setNotice('Selecione no máximo dois carros para comparar.');
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  }

  const selectedVehicles = selectedIds
    .map((id) => vehicles.find((vehicle) => vehicle.id === id))
    .filter((vehicle): vehicle is Vehicle => Boolean(vehicle));

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text variant="labelMedium" style={styles.eyebrow}>GARAGEM EXPERT · EXPLORAR</Text>
        <Text variant="headlineLarge" style={styles.title}>Compare carros</Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Consulte modelos, veja a ficha técnica e salve os seus favoritos.
        </Text>

        <Card mode="outlined" style={styles.searchCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>Buscar modelo</Text>
            <View style={styles.fieldRow}>
              <TextInput
                mode="outlined"
                label="Ano"
                value={query.year}
                onChangeText={(year) => setQuery({ ...query, year })}
                keyboardType="number-pad"
                maxLength={4}
                style={styles.yearField}
                accessibilityLabel="Ano do carro"
              />
              <TextInput
                mode="outlined"
                label="Marca"
                value={query.make}
                onChangeText={(make) => setQuery({ ...query, make })}
                style={styles.makeField}
                accessibilityLabel="Marca do carro"
              />
            </View>
            <TextInput
              mode="outlined"
              label="Modelo"
              value={query.model}
              onChangeText={(model) => setQuery({ ...query, model })}
              onSubmitEditing={() => void search(query)}
              style={styles.modelField}
              accessibilityLabel="Modelo do carro"
            />
            <Button
              mode="contained"
              icon="magnify"
              onPress={() => void search(query)}
              loading={loading}
              disabled={loading}
              style={styles.searchButton}
              contentStyle={styles.buttonContent}
            >
              Buscar carros
            </Button>
            <Text variant="bodySmall" style={styles.hint}>
              Exemplo: 2024 Ford Mustang. Uma nova busca limpa a comparação atual.
            </Text>
          </Card.Content>
        </Card>

        {!!error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
        {!!notice && <Text style={styles.notice} accessibilityRole="alert">{notice}</Text>}
        {!!storageError && <Text style={styles.error} accessibilityRole="alert">{storageError}</Text>}
        {loading && <ActivityIndicator animating color={palette.primary} style={styles.loader} />}

        {selectedVehicles.length === 2 && (
          <ComparisonCard vehicles={[selectedVehicles[0], selectedVehicles[1]]} />
        )}

        {!loading && vehicles.length > 0 && (
          <>
            <View style={styles.resultsHeader}>
              <Text variant="titleLarge" style={styles.sectionTitle}>Versões encontradas</Text>
              <Text variant="labelMedium" style={styles.count}>{vehicles.length} de até 12</Text>
            </View>
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                selected={selectedIds.includes(vehicle.id)}
                onCompare={() => toggleCompare(vehicle.id)}
                onDetails={() => router.push({
                  pathname: '/vehicle/[id]',
                  params: { id: String(vehicle.id), trim: vehicle.trim },
                })}
              />
            ))}
          </>
        )}

        <Text variant="bodySmall" style={styles.source}>
          Fonte: FuelEconomy.gov (EPA, EUA). Dados técnicos, sem preços de venda. Consumo em MPG ou MPGe para elétricos.
        </Text>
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
  searchCard: { backgroundColor: palette.surface, borderColor: palette.border },
  sectionTitle: { color: palette.text, fontWeight: '800' },
  fieldRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  yearField: { width: 105, backgroundColor: palette.surface },
  makeField: { flex: 1, backgroundColor: palette.surface },
  modelField: { marginTop: 10, backgroundColor: palette.surface },
  searchButton: { marginTop: 16 },
  buttonContent: { height: 46 },
  hint: { color: palette.muted, marginTop: 10 },
  error: { color: palette.error, marginTop: 16, padding: 12, backgroundColor: '#FCEEEE', borderRadius: 8 },
  notice: { color: palette.text, marginTop: 16, padding: 12, backgroundColor: palette.primarySoft, borderRadius: 8 },
  loader: { marginVertical: 30 },
  resultsHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 24, marginBottom: 12 },
  count: { color: palette.primary, backgroundColor: palette.primarySoft, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8 },
  source: { color: palette.muted, marginTop: 18, lineHeight: 18 },
});
