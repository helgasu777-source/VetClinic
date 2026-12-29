import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { AppointmentsService } from './appointments.service';
import { Appointment } from './entities/appointment.entity';
import { AppointmentStatus } from './enums/appointment-status.enum';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentNotFoundException } from './exceptions/appointment-not-found.exception';
import { AppointmentSlotAlreadyBookedException } from './exceptions/appointment-slot-already-booked.exception';
import { Pet } from '../pets/entities/pet.entity';
import { VetClinic } from '../vet-clinics/entities/vet-clinic.entity';

describe('AppointmentsService', () => {
    let service: AppointmentsService;

    const appointmentsRepositoryMock = {
        find: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn(),
        save: jest.fn(),
    };

    const petsRepositoryMock = {
        findOne: jest.fn(),
    };

    const vetClinicsRepositoryMock = {
        findOne: jest.fn(),
    };

    const loggerMock = {
        log: jest.fn(),
        warn: jest.fn(),
        error: jest.fn(),
        debug: jest.fn(),
    };

    beforeEach(async () => {
        jest.clearAllMocks();

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                AppointmentsService,
                {
                    provide: getRepositoryToken(Appointment),
                    useValue: appointmentsRepositoryMock,
                },
                {
                    provide: getRepositoryToken(Pet),
                    useValue: petsRepositoryMock,
                },
                {
                    provide: getRepositoryToken(VetClinic),
                    useValue: vetClinicsRepositoryMock,
                },
                {
                    provide: WINSTON_MODULE_NEST_PROVIDER,
                    useValue: loggerMock,
                },
            ],
        }).compile();

        service = module.get<AppointmentsService>(AppointmentsService);
    });

    // 1. Позитивный тест: получение записи на приём по id
    it('should return appointment by id when it exists', async () => {
        // Arrange
        const appointment = new Appointment();
        appointment.id = 1;
        appointment.status = AppointmentStatus.SCHEDULED;
        appointment.petId = 1;
        appointment.vetClinicId = 1;

        appointmentsRepositoryMock.findOne.mockResolvedValue(appointment);

        // Act
        const result = await service.findById(1);

        // Assert
        expect(result).toBe(appointment);
        expect(appointmentsRepositoryMock.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    // 2. Позитивный тест: успешная запись на свободное время
    it('should create and save appointment when pet, clinic exist and time slot is free', async () => {
        // Arrange
        const appointmentDate = new Date('2026-12-30T15:00:00');
        const dto: CreateAppointmentDto = {
            appointmentDate,
            notes: 'Плановая вакцинация',
            petId: 1,
            vetClinicId: 1,
        };
        const savedAppointment = {
            id: 5,
            ...dto,
            status: AppointmentStatus.SCHEDULED,
        } as Appointment;

        petsRepositoryMock.findOne.mockResolvedValue({ id: 1 } as Pet);
        vetClinicsRepositoryMock.findOne.mockResolvedValue({ id: 1 } as VetClinic);
        appointmentsRepositoryMock.findOne.mockResolvedValue(null); // Слот свободен
        appointmentsRepositoryMock.create.mockReturnValue(savedAppointment);
        appointmentsRepositoryMock.save.mockResolvedValue(savedAppointment);

        // Act
        const result = await service.create(dto);

        // Assert
        expect(result).toEqual(savedAppointment);
        expect(appointmentsRepositoryMock.save).toHaveBeenCalledWith(savedAppointment);
    });

    // 3. Негативный тест: запись на приём с указанным id не найдена
    it('should throw AppointmentNotFoundException when appointment does not exist', async () => {
        // Arrange
        appointmentsRepositoryMock.findOne.mockResolvedValue(null);

        // Act & Assert
        await expect(service.findById(999)).rejects.toThrow(AppointmentNotFoundException);
        expect(appointmentsRepositoryMock.findOne).toHaveBeenCalledWith({ where: { id: 999 } });
    });

    // 4. Негативный тест: выбранное время в этой клинике уже занято
    it('should throw AppointmentSlotAlreadyBookedException and not save when slot is already booked', async () => {
        // Arrange
        const appointmentDate = new Date('2026-12-30T15:00:00');
        const dto: CreateAppointmentDto = {
            appointmentDate,
            notes: 'Повторная запись на то же время',
            petId: 1,
            vetClinicId: 1,
        };

        petsRepositoryMock.findOne.mockResolvedValue({ id: 1 } as Pet);
        vetClinicsRepositoryMock.findOne.mockResolvedValue({ id: 1 } as VetClinic);
        appointmentsRepositoryMock.findOne.mockResolvedValue({ id: 10, ...dto } as Appointment); // Слот занят

        // Act & Assert
        await expect(service.create(dto)).rejects.toThrow(AppointmentSlotAlreadyBookedException);
        expect(appointmentsRepositoryMock.save).not.toHaveBeenCalled();
    });
});