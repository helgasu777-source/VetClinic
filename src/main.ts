import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Настройка заголовка и описания документации Swagger
  const config = new DocumentBuilder()
      .setTitle('VetClinic API')
      .setDescription('Документация REST API для сети ветеринарных клиник')
      .setVersion('1.0')
      .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document); // Доступно по http://localhost:3000/swagger

  await app.listen(3000);
}
bootstrap();