import { Injectable, Logger, ServiceUnavailableException, BadRequestException } from '@nestjs/common';
import axios from 'axios';
import configuration from '../config/configuration';
import { MemoryCacheService } from '../cache/memory-cache.service';

interface CurrentWeatherResponse {
  source: 'cache' | 'live';
  city: string;
  unitGroup: string;
  fetchedAt: string;
  data: any;
}

@Injectable()
export class WeatherService {
  private readonly logger = new Logger(WeatherService.name);
  private readonly apiKey = configuration().visualCrossing.apiKey;
  private readonly unitGroup = configuration().visualCrossing.unitGroup;
  private readonly ttl = configuration().cache.ttlSeconds;

  constructor(private readonly cache: MemoryCacheService) {}

  private cacheKey(city: string) {
    return `weather:${this.unitGroup}:${city.toLowerCase()}`;
  }

  async getCurrentWeather(city: string): Promise<CurrentWeatherResponse> {
    if (!this.apiKey) {
      // Candidate may choose to throw instead
      this.logger.warn('VC_API_KEY is missing. Set it in .env');
      throw new ServiceUnavailableException('Server misconfiguration: missing VC_API_KEY');
    }

    const key = this.cacheKey(city);

    // 1) Try cache
    const cached = this.cache.get(key);
    if (cached) {
      return {
        source: 'cache',
        city,
        unitGroup: this.unitGroup,
        fetchedAt: new Date().toISOString(),
        data: JSON.parse(cached),
      };
    }

    // 2) Fetch live
    try {
      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(
        city,
      )}?unitGroup=${this.unitGroup}&include=current&key=${this.apiKey}`;

      const res = await axios.get(url, { timeout: 8000 });
      const data = res.data;

      // naive 404 detection (candidate can improve based on actual API errors)
      if (!data) {
        throw new BadRequestException('City not found');
      }

      // write-through cache
      this.cache.set(key, JSON.stringify(data), this.ttl);

      return {
        source: 'live',
        city,
        unitGroup: this.unitGroup,
        fetchedAt: new Date().toISOString(),
        data,
      };
    } catch (err: any) {
      // Map common axios errors (candidate can expand this)
      const status = err?.response?.status;
      if (status === 404) {
        throw new BadRequestException('City not found');
      }
      this.logger.error(`Weather fetch failed for ${city}: ${err?.message || err}`);
      throw new ServiceUnavailableException('Weather provider unavailable');
    }
  }
}
