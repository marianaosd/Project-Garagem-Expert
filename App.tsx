import { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { getVehicles, type Vehicle } from './src/api/fuelEconomy';

const COLORS = {
  background: '#FFF7FA',
  card: '#FFFFFF',
  ink: '#2E1A27',
  muted: '#765F6C',
  primary: '#B4236F',
  line: '#E9D5DF',
  soft: '#FCE7F1',
  error: '#A83232',
};

function valueOrDash(value: string | number | null | undefined, suffix = '') {
  return value === null || value === undefined || value === '' || value === 0
    ? '—'
    : `${value}${suffix}`;
}

function economyUnit(vehicle: Vehicle) {
  return vehicle.fuelType.toLowerCase() === 'electricity' ? ' MPGe' : ' MPG';
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.spec}>
      <Text style={styles.specLabel}>{label}</Text>
      <Text style={styles.specValue}>{value}</Text>
    </View>
  );
}

export default function App() {
  const [year, setYear] = useState('2024');
  const [make, setMake] = useState('Ford');
  const [model, setModel] = useState('Mustang');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedVehicles, setSelectedVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const requestId = useRef(0);

  async function search(searchYear = year, searchMake = make, searchModel = model) {
    const parsedYear = Number(searchYear);
    if (!Number.isInteger(parsedYear) || parsedYear < 1984 || parsedYear > 2100) {
      setError('Informe um ano válido a partir de 1984.');
      return;
    }
    if (!searchMake.trim() || !searchModel.trim()) {
      setError('Preencha a marca e o modelo.');
      return;
    }

    const currentRequest = ++requestId.current;
    setLoading(true);
    setError('');
    setNotice('');
    setVehicles([]);
    setSelectedVehicles([]);

    try {
      const results = await getVehicles(parsedYear, searchMake.trim(), searchModel.trim());
      if (currentRequest !== requestId.current) return;
      setVehicles(results);
      if (results.length === 0) {
        setNotice('Nenhum carro encontrado. Confira a grafia ou tente outro ano.');
      }
    } catch (cause) {
      if (currentRequest !== requestId.current) return;
      setError(cause instanceof Error ? cause.message : 'Não foi possível consultar a API.');
    } finally {
      if (currentRequest === requestId.current) setLoading(false);
    }
  }

  useEffect(() => {
    void search('2024', 'Ford', 'Mustang');
  }, []);

  function toggleSelection(vehicle: Vehicle) {
    setNotice('');
    if (selectedVehicles.some((selected) => selected.id === vehicle.id)) {
      setSelectedVehicles(selectedVehicles.filter((selected) => selected.id !== vehicle.id));
      return;
    }
    if (selectedVehicles.length === 2) {
      setNotice('Selecione no máximo dois carros para comparar.');
      return;
    }
    setSelectedVehicles([...selectedVehicles, vehicle]);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>GARAGEM EXPERT · EXPLORAR</Text>
        <Text style={styles.title}>Compare carros</Text>
        <Text style={styles.subtitle}>
          Encontre versões de um modelo e compare consumo e características.
        </Text>

        <View style={styles.searchCard}>
          <Text style={styles.sectionTitle}>Buscar modelo</Text>
          <View style={styles.fieldRow}>
            <View style={styles.yearField}>
              <Text style={styles.label}>Ano</Text>
              <TextInput
                style={styles.input}
                value={year}
                onChangeText={setYear}
                keyboardType="number-pad"
                maxLength={4}
                placeholder="2024"
                accessibilityLabel="Ano do carro"
              />
            </View>
            <View style={styles.makeField}>
              <Text style={styles.label}>Marca</Text>
              <TextInput
                style={styles.input}
                value={make}
                onChangeText={setMake}
                autoCapitalize="words"
                placeholder="Ford"
                accessibilityLabel="Marca do carro"
              />
            </View>
          </View>
          <Text style={styles.label}>Modelo</Text>
          <TextInput
            style={styles.input}
            value={model}
            onChangeText={setModel}
            autoCapitalize="words"
            placeholder="Mustang"
            accessibilityLabel="Modelo do carro"
            onSubmitEditing={() => void search()}
          />
          <Pressable
            style={({ pressed }) => [styles.searchButton, pressed && styles.pressed]}
            onPress={() => void search()}
            disabled={loading}
            accessibilityRole="button"
          >
            <Text style={styles.searchButtonText}>{loading ? 'Buscando...' : 'Buscar carros'}</Text>
          </Pressable>
          <Text style={styles.hint}>Exemplo: 2024 Ford Mustang. Selecione duas versões da mesma busca; uma nova consulta limpa a comparação.</Text>
        </View>

        {loading && <ActivityIndicator size="large" color={COLORS.primary} style={styles.loader} />}
        {!!error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
        {!!notice && <Text style={styles.notice} accessibilityRole="alert">{notice}</Text>}

        {!loading && vehicles.length > 0 && (
          <>
            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>Versões encontradas</Text>
              <Text style={styles.count}>{vehicles.length} de até 12</Text>
            </View>
            {vehicles.map((vehicle) => {
              const selected = selectedVehicles.some((item) => item.id === vehicle.id);
              return (
                <View key={vehicle.id} style={[styles.vehicleCard, selected && styles.selectedCard]}>
                  <View style={styles.cardHeading}>
                    <View style={styles.headingText}>
                      <Text style={styles.vehicleName}>{vehicle.year} {vehicle.make} {vehicle.model}</Text>
                      <Text style={styles.trim}>{vehicle.trim}</Text>
                    </View>
                    <Text style={styles.vehicleBadge}>{vehicle.fuelType || 'Veículo'}</Text>
                  </View>
                  <View style={styles.specRow}>
                    <Spec label="Cidade" value={valueOrDash(vehicle.cityMpg, economyUnit(vehicle))} />
                    <Spec label="Estrada" value={valueOrDash(vehicle.highwayMpg, economyUnit(vehicle))} />
                    <Spec label="Combinado" value={valueOrDash(vehicle.combinedMpg, economyUnit(vehicle))} />
                  </View>
                  <Pressable
                    style={[styles.selectButton, selected && styles.selectedButton]}
                    onPress={() => toggleSelection(vehicle)}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                  >
                    <Text style={[styles.selectButtonText, selected && styles.selectedButtonText]}>
                      {selected ? 'Selecionado ✓' : 'Adicionar à comparação'}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
          </>
        )}

        {selectedVehicles.length === 2 && (
          <View style={styles.comparisonCard}>
            <Text style={styles.sectionTitle}>Comparação</Text>
            <View style={styles.compareHeading}>
              <Text style={styles.compareLabel}>Dado</Text>
              {selectedVehicles.map((vehicle) => (
                <Text key={vehicle.id} style={styles.compareValue} numberOfLines={3}>
                  {vehicle.model}{'\n'}{vehicle.trim}
                </Text>
              ))}
            </View>
            {([
              ['Consumo cidade', 'cityMpg', ' MPG'],
              ['Consumo estrada', 'highwayMpg', ' MPG'],
              ['Consumo médio', 'combinedMpg', ' MPG'],
              ['Combustível', 'fuelType', ''],
              ['Transmissão', 'transmission', ''],
              ['Cilindros', 'cylinders', ''],
              ['Motor', 'displacement', ' L'],
            ] as const).map(([label, field, suffix]) => (
              <View style={styles.compareRow} key={field}>
                <Text style={styles.compareLabel}>{label}</Text>
                {selectedVehicles.map((vehicle) => (
                  <Text key={vehicle.id} style={styles.compareValue}>
                    {valueOrDash(vehicle[field], field.endsWith('Mpg') ? economyUnit(vehicle) : suffix)}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}

        <Text style={styles.source}>
          Fonte: FuelEconomy.gov (EPA, EUA). Dados técnicos, sem preços de venda. Consumo em MPG (ou MPGe para elétricos).
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  content: { paddingHorizontal: 20, paddingTop: 28, paddingBottom: 40, maxWidth: 760, width: '100%', alignSelf: 'center' },
  eyebrow: { color: COLORS.primary, fontWeight: '800', fontSize: 12, letterSpacing: 1.3 },
  title: { color: COLORS.ink, fontSize: 32, fontWeight: '800', marginTop: 8 },
  subtitle: { color: COLORS.muted, fontSize: 15, lineHeight: 22, marginTop: 8, marginBottom: 24 },
  searchCard: { backgroundColor: COLORS.card, borderRadius: 20, padding: 18, borderWidth: 1, borderColor: COLORS.line },
  sectionTitle: { fontSize: 19, fontWeight: '800', color: COLORS.ink },
  fieldRow: { flexDirection: 'row', gap: 12, marginTop: 18 },
  yearField: { width: 100 },
  makeField: { flex: 1 },
  label: { color: COLORS.muted, fontSize: 13, fontWeight: '700', marginBottom: 7, marginTop: 14 },
  input: { backgroundColor: '#FFFBFD', borderWidth: 1, borderColor: COLORS.line, borderRadius: 11, paddingHorizontal: 13, height: 48, color: COLORS.ink, fontSize: 16 },
  searchButton: { backgroundColor: COLORS.primary, borderRadius: 11, paddingVertical: 15, alignItems: 'center', marginTop: 18 },
  searchButtonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  pressed: { opacity: 0.75 },
  hint: { color: COLORS.muted, fontSize: 12, marginTop: 11 },
  loader: { marginVertical: 32 },
  error: { color: COLORS.error, backgroundColor: '#FCEEEE', borderRadius: 10, padding: 14, marginTop: 18 },
  notice: { color: COLORS.ink, backgroundColor: COLORS.soft, borderRadius: 10, padding: 14, marginTop: 18 },
  resultsHeader: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 30, marginBottom: 12 },
  count: { backgroundColor: COLORS.soft, color: COLORS.primary, fontWeight: '800', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 9 },
  vehicleCard: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.line, borderRadius: 17, padding: 17, marginBottom: 12 },
  selectedCard: { borderColor: COLORS.primary, borderWidth: 2 },
  cardHeading: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  headingText: { flex: 1 },
  vehicleName: { color: COLORS.ink, fontSize: 18, fontWeight: '800' },
  trim: { color: COLORS.muted, fontSize: 13, marginTop: 5, lineHeight: 18 },
  vehicleBadge: { color: COLORS.primary, backgroundColor: COLORS.soft, fontSize: 11, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8, overflow: 'hidden', alignSelf: 'flex-start', maxWidth: 105 },
  specRow: { flexDirection: 'row', marginTop: 18, paddingVertical: 14, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.line },
  spec: { flex: 1 },
  specLabel: { color: COLORS.muted, fontSize: 11 },
  specValue: { color: COLORS.ink, fontSize: 14, fontWeight: '800', marginTop: 5 },
  selectButton: { borderWidth: 1, borderColor: COLORS.primary, borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 14 },
  selectedButton: { backgroundColor: COLORS.soft },
  selectButtonText: { color: COLORS.primary, fontWeight: '800' },
  selectedButtonText: { color: COLORS.primary },
  comparisonCard: { backgroundColor: COLORS.card, borderRadius: 17, borderWidth: 1, borderColor: COLORS.line, padding: 17, marginTop: 20 },
  compareHeading: { flexDirection: 'row', paddingVertical: 14, marginTop: 8 },
  compareRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: COLORS.line, paddingVertical: 13 },
  compareLabel: { width: '34%', color: COLORS.muted, fontSize: 12, fontWeight: '700' },
  compareValue: { width: '33%', color: COLORS.ink, fontSize: 12, fontWeight: '700', paddingRight: 4 },
  source: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginTop: 24 },
});
