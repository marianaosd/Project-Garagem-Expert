import type { Vehicle } from '../api/fuelEconomy';

export function displayValue(value: string | number | null | undefined, suffix = ''): string {
  return value === null || value === undefined || value === '' || value === 0
    ? '—'
    : `${value}${suffix}`;
}

export function economyUnit(vehicle: Vehicle): string {
  return vehicle.fuelType.toLowerCase() === 'electricity' ? ' MPGe' : ' MPG';
}
