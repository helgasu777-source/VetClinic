import { HttpStatus, INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import request from 'supertest';
import { Repository } from 'typeorm';
import { AppModule } from '../src/app.module';
import { Appointment } from '../src/appointments/entities/appointment.entity';
import { AppointmentStatus } from '../src/appointments/enums/appointment-status.enum';
import { GlobalExceptionFilter } from '../src/common/filters/global-exception.filter';
import { Owner } from '../src/owners/entities/owner.entity';
import { Pet } from '../src/pets/entities/pet.entity';
import { PetSpecies } from '../src/pets/enums/pet-species.enum';
import { VetClinic } from '../src/vet-clinics/entities/vet-clinic.entity';

describe('AppointmentsController (Integration)', () => {
    let app: INestApplication;
    let appointmentsRepository: Repository<Appointment>;
    let petsRepository: Repository<Pet>;
    let ownersRepository: Repository<Owner>;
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

        appointmentsRepository = moduleRef.get<Repository<Appointment>>(getRepositoryToken(Appointment));
        petsRepository = moduleRef.get<Repository<Pet>>(getRepositoryToken(Pet));
        ownersRepository = moduleRef.get<Repository<Owner>>(getRepositoryToken(Owner));
        vetClinicsRepository = moduleRef.get<Repository<VetClinic>>(getRepositoryToken(VetClinic));
    });

    beforeEach(async () => {
        await appointmentsRepository.query(
            'TRUNCATE TABLE "appointments", "pets", "owners", "vet_clinics" RESTART IDENTITY CASCADE;',
        );
    });

    afterAll(async () => {
        await app.close();
    });

    // 1. Позитивный тест: успешная запись на приём в рабочее время
    it('POST /appointments - should schedule appointment and save to test DB', async () => {
        // Arrange
        const owner = await ownersRepository.save(
            ownersRepository.create({ fullName: 'Иванов И.И.', phone: '+49-111', email: 'i@test.com' }),
        );
        const pet = await petsRepository.save(
            petsRepository.create({
                name: 'Барсик',
                species: PetSpecies.CAT,
                birthDate: new Date('2022-05-10'),
                ownerId: owner.id,
            }),
        );
        const clinic = await vetClinicsRepository.save(
            vetClinicsRepository.create({ name: 'VetClinic 1', address: 'ул. Мира 1', phone: '+49-222' }),
        );

        const payload = {
            appointmentDate: '2026-12-30T14:00:00',
            notes: 'Плановая вакцинация',
            petId: pet.id,
            vetClinicId: clinic.id,
        };

        // Act
        const response = await request(app.getHttpServer()).post('/appointments').send(payload);

        // Assert
        expect(response.status).toBe(HttpStatus.CREATED);
        expect(response.body.status).toBe(AppointmentStatus.SCHEDULED);

        const appointmentsInDb = await appointmentsRepository.find();
        expect(appointmentsInDb).toHaveLength(1);
    });

    // 2. Позитивный тест: получение списка записей на приём
    it('GET /appointments - should return list of appointments', async () => {
        // Arrange
        await appointmentsRepository.save(
            appointmentsRepository.create({
                appointmentDate: new Date('2026-12-30T11:00:00'),
                status: AppointmentStatus.SCHEDULED,
                notes: 'Осмотр',
                petId: 1,
                vetClinicId: 1,
            }),
        );

        // Act
        const response = await request(app.getHttpServer()).get('/appointments');

        // Assert
        expect(response.status).toBe(HttpStatus.OK);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].notes).toBe('Осмотр');
    });

    // 3. Негативный тест: попытка записаться на ночное время (срабатывает кастомный валидатор -> 400 Bad Request)
    it('POST /appointments - should return 400 when appointment time is outside working hours', async () => {
        // Arrange
        const invalidPayload = {
            appointmentDate: '2026-12-30T03:00:00', // 3 часа ночи — клиника закрыта
            notes: 'Ночной визит',
            petId: 1,
            vetClinicId: 1,
        };

        // Act
        const response = await request(app.getHttpServer()).post('/appointments').send(invalidPayload);

        // Assert
        expect(response.status).toBe(HttpStatus.BAD_REQUEST);
        const appointmentsInDb = await appointmentsRepository.find();
        expect(appointmentsInDb).toHaveLength(0);
    });

    // 4. Негативный тест: попытка занять уже забронированный слот времени (409 Conflict)
    it('POST /appointments - should return 409 when time slot is already booked', async () => {
        // Arrange
        const owner = await ownersRepository.save(
            ownersRepository.create({ fullName: 'Иванов И.И.', phone: '+49-333', email: 'i2@test.com' }),
        );
        const pet = await petsRepository.save(
            petsRepository.create({
                name: 'Барсик',
                species: PetSpecies.CAT,
                birthDate: new Date('2022-05-10'),
                ownerId: owner.id,
            }),
        );
        const clinic = await vetClinicsRepository.save(
            vetClinicsRepository.create({ name: 'VetClinic 1', address: 'ул. Мира 2', phone: '+49-444' }),
        );

        const slotDate = '2026-12-30T15:00:00';
        await appointmentsRepository.save(
            appointmentsRepository.create({
                appointmentDate: new Date(slotDate),
                status: AppointmentStatus.SCHEDULED,
                notes: 'Первая запись',
                petId: pet.id,
                vetClinicId: clinic.id,
            }),
        );

        // Act
        const response = await request(app.getHttpServer()).post('/appointments').send({
            appointmentDate: slotDate,
            notes: 'Повторная запись на то же время',
            petId: pet.id,
            vetClinicId: clinic.id,
        });

        // Assert
        expect(response.status).toBe(HttpStatus.CONFLICT);
        const appointmentsInDb = await appointmentsRepository.find();
        expect(appointmentsInDb).toHaveLength(1);
    });
});