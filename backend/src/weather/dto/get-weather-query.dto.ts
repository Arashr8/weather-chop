import { IsString, IsNotEmpty, Length } from 'class-validator';
import { Transform } from 'class-transformer';

export class GetWeatherQueryDto {
  @IsString({ message: 'City must be a string' })
  @IsNotEmpty({ message: 'City parameter is required' })
  @Transform(({ value }) => value?.trim())
  @Length(1, 200, { message: 'City name must be between 1 and 200 characters' })
  city!: string;
}
