import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OwnersModule } from './owners/owners.module';
import { PetsModule } from './pets/pets.module';
import { VetClinicsModule } from './vet-clinics/vet-clinics.module';
import { AppointmentsModule } from './appointments/appointments.module';

@Module({
  imports: [
    WinstonModule.forRoot({
      level: 'debug', // Разрешаем уровни от debug и выше (debug, info, warn, error)
      format: winston.format.combine(
          winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
          winston.format.printf(({ timestamp, level, message, context }) => {
            const ctx = context ? `[${context}] ` : '';
            return `${timestamp} [${level.toUpperCase()}] ${ctx}${message}`;
          }),
      ),
      transports: [
        // 1. Вывод логов в консоль
        new winston.transports.Console(),
        // 2. Запись всех логов в файл application.log в корне проекта
        new winston.transports.File({
          filename: 'application.log',
        }),
      ],
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'qwerty123', // <-- Оставьте ваш актуальный пароль от PostgreSQL
      database: process.env.DB_NAME || 'vet_clinic_db', // <-- Если задан DB_NAME, берём тестовую БД
      autoLoadEntities: true,
      synchronize: true,
    }),
    OwnersModule,
    PetsModule,
    VetClinicsModule,
    AppointmentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}