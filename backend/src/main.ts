import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // Validate API key before starting server
  if (!process.env.VC_API_KEY) {
    Logger.error('❌ FATAL: VC_API_KEY environment variable is not set', 'Bootstrap');
    Logger.error('Please set VC_API_KEY in your .env file. See README for instructions.', 'Bootstrap');
    process.exit(1);
  }

  const app = await NestFactory.create(AppModule, { cors: true });

  // Enable basic validation (candidate may tweak)
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: false }));

  const port = process.env.PORT || 3000;
  await app.listen(port);
  Logger.log(`🚀 Weather Wrapper Lite listening on http://localhost:${port}`);
}

bootstrap();
