const BASE_URL = 'https://www.fueleconomy.gov/ws/rest';

type MenuItem = { text: string; value: string };
type MenuResponse = { menuItem?: MenuItem[] | MenuItem };

type VehicleResponse = {
  id: number | string;
  year: number | string;
  make: string;
  model: string;
  city08?: number | string;
  highway08?: number | string;
  comb08?: number | string;
  fuelType?: string;
  trany?: string;
  cylinders?: number | string;
  displ?: number | string;
};

export type Vehicle = {
  id: number;
  year: number;
  make: string;
  model: string;
  trim: string;
  cityMpg: number | null;
  highwayMpg: number | null;
  combinedMpg: number | null;
  fuelType: string;
  transmission: string;
  cylinders: number | null;
  displacement: number | null;
};

function numericValue(value: number | string | undefined): number | null {
  if (value === undefined || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function toVehicle(item: VehicleResponse, trim?: string): Vehicle {
  return {
    id: Number(item.id),
    year: Number(item.year),
    make: item.make,
    model: item.model,
    trim: trim || [item.trany, item.cylinders ? `${item.cylinders} cilindros` : ''].filter(Boolean).join(' · '),
    cityMpg: numericValue(item.city08),
    highwayMpg: numericValue(item.highway08),
    combinedMpg: numericValue(item.comb08),
    fuelType: item.fuelType ?? '',
    transmission: item.trany ?? '',
    cylinders: numericValue(item.cylinders),
    displacement: numericValue(item.displ),
  };
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`A API de veículos respondeu com erro ${response.status}. Tente novamente.`);
  }
  return response.json() as Promise<T>;
}

export async function getVehicleById(id: number, trim?: string): Promise<Vehicle> {
  if (!Number.isInteger(id) || id <= 0) throw new Error('Identificador de carro inválido.');
  const item = await getJson<VehicleResponse>(`/vehicle/${id}`);
  return toVehicle(item, trim);
}

export async function getVehicles(year: number, make: string, model: string): Promise<Vehicle[]> {
  const query = `year=${year}&make=${encodeURIComponent(make)}&model=${encodeURIComponent(model)}`;
  const menu = await getJson<MenuResponse>(`/vehicle/menu/options?${query}`);
  const options = !menu.menuItem ? [] : Array.isArray(menu.menuItem) ? menu.menuItem : [menu.menuItem];

  // Limita chamadas simultâneas e mantém a primeira busca rápida no celular.
  const details = await Promise.all(
    options.slice(0, 12).map(async (option) => {
      const id = Number(option.value);
      if (!Number.isInteger(id)) return null;
      return getVehicleById(id, option.text);
    }),
  );
  return details.filter((vehicle): vehicle is Vehicle => vehicle !== null);
}
