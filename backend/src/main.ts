import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';
import { seedDatabase } from './common/seed';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // CORS'u tüm portlar için etkinleştir
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
  });

  const dataSource = app.get(DataSource);
  await seedDatabase(dataSource);

  await app.listen(3000);
  console.log('🚀 Backend çalışıyor: http://localhost:3000');
}

bootstrap();