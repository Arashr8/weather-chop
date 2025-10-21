import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  // Enable basic validation (candidate may tweak)
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: false }));

  const port = process.env.PORT || 3000;
  await app.listen(port);
  Logger.log(`🚀 Weather Wrapper Lite listening on http://localhost:${port}`);
}

bootstrap();
