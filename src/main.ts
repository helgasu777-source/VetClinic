import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Включаем глобальную проверку всех входящих DTO
  app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true, // Автоматически отбрасывает лишние поля, которых нет в DTO
        transform: true, // Преобразует типы (например, строку даты в объект Date)
      }),
  );

  const config = new DocumentBuilder()
      .setTitle('VetClinic API')
      .setDescription('Документация REST API для сети ветеринарных клиник')
      .setVersion('1.0')
      .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  await app.listen(3000);
}
bootstrap();