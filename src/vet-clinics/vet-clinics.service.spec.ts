import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { VetClinicsService } from './vet-clinics.service';
import { VetClinic } from './entities/vet-clinic.entity';
import { CreateVetClinicDto } from './dto/create-vet-clinic.dto';
import { VetClinicNotFoundException } from './exceptions/vet-clinic-not-found.exception';
import { VetClinicAlreadyExistsException } from './exceptions/vet-clinic-already-exists.exception';

describe('VetClinicsService', () => {
    let service: VetClinicsService;

    const vetClinicsRepositoryMock = {
        find: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn(),
        save: jest.fn(),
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
                VetClinicsService,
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

        service = module.get<VetClinicsService>(VetClinicsService);
    });

    // 1. Позитивный тест: получение клиники по id
    it('should return vet clinic by id when it exists', async () => {
        // Arrange
        const clinic = new VetClinic();
        clinic.id = 1;
        clinic.name = 'VetClinic Центральная';
        clinic.address = 'ул. Ленина, д. 10';
        clinic.phone = '+49-761-100-20-30';

        vetClinicsRepositoryMock.findOne.mockResolvedValue(clinic);

        // Act
        const result = await service.findById(1);

        // Assert
        expect(result).toBe(clinic);
        expect(vetClinicsRepositoryMock.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    // 2. Позитивный тест: успешное открытие нового филиала клиники
    it('should create and save a new vet clinic when address is unique', async () => {
        // Arrange
        const dto: CreateVetClinicDto = {
            name: 'VetClinic Южная',
            address: 'ул. Садовая, д. 25',
            phone: '+49-761-999-88-77',
        };
        const savedClinic = { id: 3, ...dto } as VetClinic;

        vetClinicsRepositoryMock.findOne.mockResolvedValue(null);
        vetClinicsRepositoryMock.create.mockReturnValue(savedClinic);
        vetClinicsRepositoryMock.save.mockResolvedValue(savedClinic);

        // Act
        const result = await service.create(dto);

        // Assert
        expect(result).toEqual(savedClinic);
        expect(vetClinicsRepositoryMock.findOne).toHaveBeenCalledWith({ where: { address: dto.address } });
        expect(vetClinicsRepositoryMock.save).toHaveBeenCalledWith(savedClinic);
    });

    // 3. Негативный тест: клиника с указанным id не найдена
    it('should throw VetClinicNotFoundException when clinic does not exist', async () => {
        // Arrange
        vetClinicsRepositoryMock.findOne.mockResolvedValue(null);

        // Act & Assert
        await expect(service.findById(999)).rejects.toThrow(VetClinicNotFoundException);
        expect(vetClinicsRepositoryMock.findOne).toHaveBeenCalledWith({ where: { id: 999 } });
    });

    // 4. Негативный тест: попытка создать филиал по уже занятому адресу
    it('should throw VetClinicAlreadyExistsException and not save when address already exists', async () => {
        // Arrange
        const dto: CreateVetClinicDto = {
            name: 'VetClinic Дубликат',
            address: 'ул. Ленина, д. 10',
            phone: '+49-761-111-22-33',
        };
        const existingClinic = { id: 1, ...dto } as VetClinic;

        vetClinicsRepositoryMock.findOne.mockResolvedValue(existingClinic);

        // Act & Assert
        await expect(service.create(dto)).rejects.toThrow(VetClinicAlreadyExistsException);
        expect(vetClinicsRepositoryMock.save).not.toHaveBeenCalled();
    });
});