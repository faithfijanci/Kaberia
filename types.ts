
export interface TravelEntry {
  id: string;
  date: string;
  stationName: string;
  distanceKm: number;
  isField: boolean;
  type: 'station' | 'field';
}

export interface FuelEntry {
  id: string;
  date: string;
  odoReading: number;
  amountPaid: number;
  pricePerLitre: number;
  fuelStation: string;
  litres: number;
}

export type ViewType = 'travel-entry' | 'fuel-entry' | 'travel-report' | 'fuel-report';
