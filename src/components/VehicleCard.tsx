import { StyleSheet, View } from 'react-native';
import { Button, Card, Chip, Divider, IconButton, Text } from 'react-native-paper';
import type { Vehicle } from '../api/fuelEconomy';
import { useFavorites } from '../context/FavoritesContext';
import { palette } from '../theme';
import { displayValue, economyUnit } from '../utils/format';
import { FilledHeartIcon, HeartIcon } from './AppIcons';
import { NavigationButton } from './NavigationButton';

type Props = {
  vehicle: Vehicle;
  onCompare?: () => void;
  selected?: boolean;
};

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text variant="labelSmall" style={styles.muted}>{label}</Text>
      <Text variant="titleSmall">{value}</Text>
    </View>
  );
}

export function VehicleCard({ vehicle, onCompare, selected = false }: Props) {
  const { isFavorite, toggleFavorite, ready } = useFavorites();
  const favorite = isFavorite(vehicle.id);

  return (
    <Card mode="outlined" style={[styles.card, selected && styles.selectedCard]}>
      <Card.Content>
        <View style={styles.heading}>
          <View style={styles.headingText}>
            <Text variant="titleMedium" style={styles.title}>
              {vehicle.year} {vehicle.make} {vehicle.model}
            </Text>
            <Text variant="bodySmall" style={styles.muted}>{vehicle.trim}</Text>
          </View>
          <IconButton
            icon={favorite ? FilledHeartIcon : HeartIcon}
            iconColor={palette.primary}
            onPress={() => toggleFavorite(vehicle)}
            disabled={!ready}
            accessibilityLabel={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            accessibilityState={{ selected: favorite, disabled: !ready }}
          />
        </View>
        <Chip compact style={styles.chip} textStyle={styles.chipText}>
          {vehicle.fuelType || 'Combustível não informado'}
        </Chip>
        <Divider style={styles.divider} />
        <View style={styles.metrics}>
          <Metric label="Cidade" value={displayValue(vehicle.cityMpg, economyUnit(vehicle))} />
          <Metric label="Estrada" value={displayValue(vehicle.highwayMpg, economyUnit(vehicle))} />
          <Metric label="Combinado" value={displayValue(vehicle.combinedMpg, economyUnit(vehicle))} />
        </View>
      </Card.Content>
      <Card.Actions>
        <NavigationButton
          href={{ pathname: '/vehicle/[id]', params: { id: String(vehicle.id), trim: vehicle.trim } }}
          label="Ver detalhes"
          push
        />
        {onCompare && (
          <Button
            mode={selected ? 'contained-tonal' : 'outlined'}
            onPress={onCompare}
            accessibilityState={{ selected }}
          >
            {selected ? 'Remover' : 'Comparar'}
          </Button>
        )}
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12, backgroundColor: palette.surface, borderColor: palette.border },
  selectedCard: { borderColor: palette.primary, borderWidth: 2 },
  heading: { flexDirection: 'row', alignItems: 'flex-start' },
  headingText: { flex: 1, paddingTop: 8 },
  title: { fontWeight: '700', color: palette.text },
  muted: { color: palette.muted },
  chip: { alignSelf: 'flex-start', marginTop: 10, backgroundColor: palette.primarySoft },
  chipText: { color: palette.primary, fontSize: 12 },
  divider: { marginTop: 16, marginBottom: 14 },
  metrics: { flexDirection: 'row', gap: 6 },
  metric: { flex: 1, gap: 3 },
});
