import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { WeatherService } from './weather.service';

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get()
  async getCurrent(@Query('city') city?: string) {
    if (!city || !city.trim()) {
      throw new BadRequestException('Missing required query param: city');
    }
    return this.weatherService.getCurrentWeather(city.trim());
  }
}
