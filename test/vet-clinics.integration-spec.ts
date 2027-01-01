import { HttpStatus, INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import request from 'supertest';
import { Repository } from 'typeorm';
import { AppModule } from '../src/app.module';
import { GlobalExceptionFilter } from '../src/common/filters/global-exception.filter';
import { VetClinic } from '../src/vet-clinics/entities/vet-clinic.entity';

describe('VetClinicsController (Integration)', () => {
    let app: INestApplication;
    let vetClinicsRepository: Repository<VetClinic>;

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

        vetClinicsRepository = moduleRef.get<Repository<VetClinic>>(getRepositoryToken(VetClinic));
    });

    beforeEach(async () => {
        await vetClinicsRepository.query('TRUNCATE TABLE "vet_clinics" RESTART IDENTITY CASCADE;');
    });

    afterAll(async () => {
        await app.close();
    });

    // 1. Позитивный тест: получение списка клиник
    it('GET /vet-clinics - should return all vet clinics', async () => {
        // Arrange
        await vetClinicsRepository.save(
            vetClinicsRepository.create({
                name: 'VetClinic Центральная',
                address: 'ул. Ленина, д. 10',
                phone: '+49-761-100-20-30',
            }),
        );

        // Act
        const response = await request(app.getHttpServer()).get('/vet-clinics');

        // Assert
        expect(response.status).toBe(HttpStatus.OK);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].name).toBe('VetClinic Центральная');
    });

    // 2. Позитивный тест: создание нового филиала клиники
    it('POST /vet-clinics - should create vet clinic and save to DB', async () => {
        // Arrange
        const payload = {
            name: 'VetClinic Северная',
            address: 'пр-т Мира, д. 45',
            phone: '+49-761-400-50-60',
        };

        // Act
        const response = await request(app.getHttpServer()).post('/vet-clinics').send(payload);

        // Assert
        expect(response.status).toBe(HttpStatus.CREATED);
        expect(response.body.address).toBe(payload.address);

        const clinicsInDb = await vetClinicsRepository.find();
        expect(clinicsInDb).toHaveLength(1);
    });

    // 3. Негативный тест: клиника не найдена (404 Not Found)
    it('GET /vet-clinics/:id - should return 404 when clinic does not exist', async () => {
        // Act
        const response = await request(app.getHttpServer()).get('/vet-clinics/999');

        // Assert
        expect(response.status).toBe(HttpStatus.NOT_FOUND);
        expect(response.body.message).toBe('Vet clinic with id 999 was not found');
    });

    // 4. Негативный тест: дубликат адреса клиники (409 Conflict)
    it('POST /vet-clinics - should return 409 when address already exists', async () => {
        // Arrange
        await vetClinicsRepository.save(
            vetClinicsRepository.create({
                name: 'VetClinic Центральная',
                address: 'ул. Ленина, д. 10',
                phone: '+49-761-100-20-30',
            }),
        );

        // Act
        const response = await request(app.getHttpServer()).post('/vet-clinics').send({
            name: 'VetClinic Копия',
            address: 'ул. Ленина, д. 10',
            phone: '+49-761-999-88-77',
        });

        // Assert
        expect(response.status).toBe(HttpStatus.CONFLICT);
        const clinicsInDb = await vetClinicsRepository.find();
        expect(clinicsInDb).toHaveLength(1);
    });
});