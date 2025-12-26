export interface Apartment {
  id: number;
  city: string;
  price: number;
  surface: number;
  serviceCharge: number;
}

export interface ApartmentStats {
  totalApartments: number;
  maxSurface: number;
  minSurface: number;
  maxPrice: number;
  minPrice: number;
  averagePrice: number;
  averageSurface: number;
  apartCountPerCity: { city: string; count: number }[];
  cityAvgPrices: { city: string; avgPrice: number }[];
  apartCountPerStatus: { status: string; count: number }[];
  featuresPerCity: { city: string; general_feature: string; count: number }[];
}