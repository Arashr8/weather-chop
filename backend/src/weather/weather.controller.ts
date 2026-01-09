import { Controller, Get, Query } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { GetWeatherQueryDto } from './dto/get-weather-query.dto';

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get()
  async getCurrent(@Query() query: GetWeatherQueryDto) {
    return this.weatherService.getCurrentWeather(query.city);
  }
}
