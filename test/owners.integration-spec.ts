import { HttpStatus, INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import request from 'supertest';
import { Repository } from 'typeorm';
import { AppModule } from '../src/app.module';
import { GlobalExceptionFilter } from '../src/common/filters/global-exception.filter';
import { Owner } from '../src/owners/entities/owner.entity';

describe('OwnersController (Integration)', () => {
    let app: INestApplication;
    let ownersRepository: Repository<Owner>;

    beforeAll(async () => {
        process.env.DB_NAME = 'vet_clinic_db_test';

        const moduleRef: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleRef.createNestApplication();
        const logger = app.get(WINSTON_MODULE_NEST_PROVIDER);
        app.useGlobalFilters(new GlobalExceptionFilter(logger));
        app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

        await app.init();

        ownersRepository = moduleRef.get<Repository<Owner>>(getRepositoryToken(Owner));
    });

    beforeEach(async () => {
        // Очищаем таблицу перед каждым тестом (с каскадом для зависимых таблиц)
        await ownersRepository.query('TRUNCATE TABLE "owners" RESTART IDENTITY CASCADE;');
    });

    afterAll(async () => {
        await app.close();
    });

    // 1. Позитивный тест: получение списка владельцев
    it('GET /owners - should return list of owners from test DB', async () => {
        // Arrange
        const owner = ownersRepository.create({
            fullName: 'Иванов Иван Иванович',
            phone: '+49-177-111-22-33',
            email: 'ivanov@test.com',
        });
        await ownersRepository.save(owner);

        // Act
        const response = await request(app.getHttpServer()).get('/owners');

        // Assert
        expect(response.status).toBe(HttpStatus.OK);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].fullName).toBe('Иванов Иван Иванович');
        expect(response.body[0].email).toBeUndefined(); // Проверяем работу Response DTO / Mapper
    });

    // 2. Позитивный тест: создание нового владельца и проверка сохранения в БД
    it('POST /owners - should create owner and save to test DB', async () => {
        // Arrange
        const payload = {
            fullName: 'Петрова Анна Сергеевна',
            phone: '+49-177-444-55-66',
            email: 'petrova@test.com',
        };

        // Act
        const response = await request(app.getHttpServer()).post('/owners').send(payload);

        // Assert (проверка HTTP-ответа)
        expect(response.status).toBe(HttpStatus.CREATED);
        expect(response.body.id).toBe(1);
        expect(response.body.fullName).toBe(payload.fullName);

        // Assert (проверка реального состояния тестовой БД)
        const ownersInDb = await ownersRepository.find();
        expect(ownersInDb).toHaveLength(1);
        expect(ownersInDb[0].email).toBe(payload.email);
    });

    // 3. Негативный тест: запрос несуществующего владельца (404 Not Found)
    it('GET /owners/:id - should return 404 when owner does not exist', async () => {
        // Act
        const response = await request(app.getHttpServer()).get('/owners/999');

        // Assert
        expect(response.status).toBe(HttpStatus.NOT_FOUND);
        expect(response.body.message).toBe('Owner with id 999 was not found');
    });

    // 4. Негативный тест: дубликат телефона (409 Conflict) и отсутствие лишней записи в БД
    it('POST /owners - should return 409 when phone already exists and not duplicate in DB', async () => {
        // Arrange
        await ownersRepository.save(
            ownersRepository.create({
                fullName: 'Первый Владелец',
                phone: '+49-177-999-00-11',
                email: 'first@test.com',
            }),
        );

        const duplicatePayload = {
            fullName: 'Второй Владелец',
            phone: '+49-177-999-00-11',
            email: 'second@test.com',
        };

        // Act
        const response = await request(app.getHttpServer()).post('/owners').send(duplicatePayload);

        // Assert
        expect(response.status).toBe(HttpStatus.CONFLICT);
        expect(response.body.message).toContain('already exists');

        // Убеждаемся, что в БД осталась только 1 исходная запись
        const ownersInDb = await ownersRepository.find();
        expect(ownersInDb).toHaveLength(1);
    });
});