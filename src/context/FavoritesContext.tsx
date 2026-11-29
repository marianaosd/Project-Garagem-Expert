import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Vehicle } from '../api/fuelEconomy';

const STORAGE_KEY = '@garagem-expert:favorites:v1';

type FavoritesContextValue = {
  favorites: Vehicle[];
  ready: boolean;
  storageError: string | null;
  isFavorite: (id: number) => boolean;
  toggleFavorite: (vehicle: Vehicle) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function isStoredVehicle(value: unknown): value is Vehicle {
  if (typeof value !== 'object' || value === null) return false;
  const car = value as Partial<Vehicle>;
  return typeof car.id === 'number' && typeof car.year === 'number' &&
    typeof car.make === 'string' && typeof car.model === 'string' &&
    typeof car.trim === 'string';
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Vehicle[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const canPersist = useRef(true);
  const writeQueue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (!active || !saved) return;
        const parsed: unknown = JSON.parse(saved);
        if (!Array.isArray(parsed)) throw new Error('Formato inválido');
        setFavorites(parsed.filter(isStoredVehicle));
      })
      .catch(() => {
        if (!active) return;
        canPersist.current = false;
        setStorageError('Não foi possível ler os favoritos salvos neste dispositivo.');
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!ready || !canPersist.current) return;
    const snapshot = JSON.stringify(favorites);
    writeQueue.current = writeQueue.current
      .catch(() => undefined)
      .then(() => AsyncStorage.setItem(STORAGE_KEY, snapshot))
      .catch(() => setStorageError('Não foi possível salvar os favoritos neste dispositivo.'));
  }, [favorites, ready]);

  const value = useMemo<FavoritesContextValue>(() => ({
    favorites,
    ready,
    storageError,
    isFavorite: (id) => favorites.some((vehicle) => vehicle.id === id),
    toggleFavorite: (vehicle) => {
      if (!ready) return;
      setFavorites((current) => current.some((item) => item.id === vehicle.id)
        ? current.filter((item) => item.id !== vehicle.id)
        : [...current, vehicle]);
    },
  }), [favorites, ready, storageError]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites deve ser usado dentro de FavoritesProvider');
  return context;
}
