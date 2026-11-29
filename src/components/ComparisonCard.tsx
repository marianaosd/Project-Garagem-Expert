import { StyleSheet, View } from 'react-native';
import { Card, Divider, Text } from 'react-native-paper';
import type { Vehicle } from '../api/fuelEconomy';
import { palette } from '../theme';
import { displayValue, economyUnit } from '../utils/format';

type Field = 'cityMpg' | 'highwayMpg' | 'combinedMpg' | 'fuelType' | 'transmission' | 'cylinders' | 'displacement';

const rows: { label: string; field: Field; suffix?: string }[] = [
  { label: 'Cidade', field: 'cityMpg' },
  { label: 'Estrada', field: 'highwayMpg' },
  { label: 'Combinado', field: 'combinedMpg' },
  { label: 'Combustível', field: 'fuelType' },
  { label: 'Transmissão', field: 'transmission' },
  { label: 'Cilindros', field: 'cylinders' },
  { label: 'Motor', field: 'displacement', suffix: ' L' },
];

export function ComparisonCard({ vehicles }: { vehicles: [Vehicle, Vehicle] }) {
  return (
    <Card mode="outlined" style={styles.card}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.title}>Comparação</Text>
        <Text variant="bodySmall" style={styles.subtitle}>Duas versões da busca atual, lado a lado.</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Dado</Text>
          {vehicles.map((vehicle) => (
            <Text key={vehicle.id} style={styles.value} numberOfLines={3}>
              {vehicle.model}{'\n'}{vehicle.trim}
            </Text>
          ))}
        </View>
        {rows.map(({ label, field, suffix }) => (
          <View key={field}>
            <Divider />
            <View style={styles.row}>
              <Text style={styles.label}>{label}</Text>
              {vehicles.map((vehicle) => (
                <Text key={vehicle.id} style={styles.value}>
                  {displayValue(vehicle[field], field.endsWith('Mpg') ? economyUnit(vehicle) : suffix)}
                </Text>
              ))}
            </View>
          </View>
        ))}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: 18, marginBottom: 16, backgroundColor: palette.surface, borderColor: palette.primary },
  title: { fontWeight: '800', color: palette.text },
  subtitle: { color: palette.muted, marginTop: 3 },
  row: { flexDirection: 'row', paddingVertical: 12, alignItems: 'flex-start' },
  label: { width: '32%', fontSize: 12, color: palette.muted, fontWeight: '700' },
  value: { width: '34%', fontSize: 12, color: palette.text, paddingRight: 6 },
});
