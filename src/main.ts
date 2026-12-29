import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // 1. Подключаем Winston как основной логгер приложения
    const logger = app.get(WINSTON_MODULE_NEST_PROVIDER);
    app.useLogger(logger);

    // 2. Подключаем глобальный Interceptor для логирования всех вызовов контроллеров
    app.useGlobalInterceptors(new LoggingInterceptor(logger));

    // 3. Подключаем глобальный Exception Filter для централизованного логирования ошибок
    app.useGlobalFilters(new GlobalExceptionFilter(logger));

    // 4. Глобальная валидация DTO (из ДЗ №12)
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            transform: true,
        }),
    );

    // 5. Документация Swagger (из ДЗ №11)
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