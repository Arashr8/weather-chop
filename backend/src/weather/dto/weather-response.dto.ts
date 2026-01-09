export interface WeatherResponseDto {
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  timestamp: string;
  unitGroup: string;
  source: 'cache' | 'live';
}
