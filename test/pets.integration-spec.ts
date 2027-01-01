import { HttpStatus, INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import request from 'supertest';
import { Repository } from 'typeorm';
import { AppModule } from '../src/app.module';
import { GlobalExceptionFilter } from '../src/common/filters/global-exception.filter';
import { Owner } from '../src/owners/entities/owner.entity';
import { Pet } from '../src/pets/entities/pet.entity';
import { PetSpecies } from '../src/pets/enums/pet-species.enum';

describe('PetsController (Integration)', () => {
    let app: INestApplication;
    let petsRepository: Repository<Pet>;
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

        petsRepository = moduleRef.get<Repository<Pet>>(getRepositoryToken(Pet));
        ownersRepository = moduleRef.get<Repository<Owner>>(getRepositoryToken(Owner));
    });

    beforeEach(async () => {
        await ownersRepository.query('TRUNCATE TABLE "pets", "owners" RESTART IDENTITY CASCADE;');
    });

    afterAll(async () => {
        await app.close();
    });

    // 1. Позитивный тест: получение питомца по id
    it('GET /pets/:id - should return pet by id', async () => {
        // Arrange
        const owner = await ownersRepository.save(
            ownersRepository.create({ fullName: 'Хозяин', phone: '+49-111', email: 'a@b.com' }),
        );
        const pet = await petsRepository.save(
            petsRepository.create({
                name: 'Барсик',
                species: PetSpecies.CAT,
                birthDate: new Date('2022-05-10'),
                ownerId: owner.id,
            }),
        );

        // Act
        const response = await request(app.getHttpServer()).get(`/pets/${pet.id}`);

        // Assert
        expect(response.status).toBe(HttpStatus.OK);
        expect(response.body.id).toBe(pet.id);
        expect(response.body.name).toBe('Барсик');
        expect(response.body.species).toBe(PetSpecies.CAT);
    });

    // 2. Позитивный тест: создание нового питомца и проверка сохранения в БД
    it('POST /pets - should create pet and save to test DB', async () => {
        // Arrange
        const owner = await ownersRepository.save(
            ownersRepository.create({ fullName: 'Хозяин', phone: '+49-222', email: 'c@d.com' }),
        );
        const payload = {
            name: 'Рекс',
            species: PetSpecies.DOG,
            birthDate: '2021-08-20',
            ownerId: owner.id,
        };

        // Act
        const response = await request(app.getHttpServer()).post('/pets').send(payload);

        // Assert
        expect(response.status).toBe(HttpStatus.CREATED);
        expect(response.body.name).toBe('Рекс');

        const petsInDb = await petsRepository.find();
        expect(petsInDb).toHaveLength(1);
        expect(petsInDb[0].ownerId).toBe(owner.id);
    });

    // 3. Негативный тест: питомец не найден (404 Not Found)
    it('GET /pets/:id - should return 404 when pet does not exist', async () => {
        // Act
        const response = await request(app.getHttpServer()).get('/pets/999');

        // Assert
        expect(response.status).toBe(HttpStatus.NOT_FOUND);
        expect(response.body.message).toBe('Pet with id 999 was not found');
    });

    // 4. Негативный тест: ошибка валидации (отрицательный ownerId / пустое имя) и пустая БД
    it('POST /pets - should return 400 when validation fails and not save to DB', async () => {
        // Arrange
        const invalidPayload = {
            name: '',
            species: PetSpecies.DOG,
            birthDate: '2021-08-20',
            ownerId: -10,
        };

        // Act
        const response = await request(app.getHttpServer()).post('/pets').send(invalidPayload);

        // Assert
        expect(response.status).toBe(HttpStatus.BAD_REQUEST);

        const petsInDb = await petsRepository.find();
        expect(petsInDb).toHaveLength(0);
    });
});