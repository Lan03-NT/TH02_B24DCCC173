export interface WeatherData {
  city: string;
  tempC: string | number;
  feelsLikeC?: string | number;
  humidity?: string | number;
  description?: string;
}
