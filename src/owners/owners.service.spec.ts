import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { OwnersService } from './owners.service';
import { Owner } from './entities/owner.entity';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { OwnerNotFoundException } from './exceptions/owner-not-found.exception';
import { OwnerAlreadyExistsException } from './exceptions/owner-already-exists.exception';

describe('OwnersService', () => {
    let service: OwnersService;

    const ownersRepositoryMock = {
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
                OwnersService,
                {
                    provide: getRepositoryToken(Owner),
                    useValue: ownersRepositoryMock,
                },
                {
                    provide: WINSTON_MODULE_NEST_PROVIDER,
                    useValue: loggerMock,
                },
            ],
        }).compile();

        service = module.get<OwnersService>(OwnersService);
    });

    // 1. Позитивный тест: получение существующего владельца по id
    it('should return owner by id when owner exists', async () => {
        // Arrange
        const owner = new Owner();
        owner.id = 1;
        owner.fullName = 'Иванов Иван Иванович';
        owner.phone = '+49-177-700-81-94';
        owner.email = 'ivanov@example.com';

        ownersRepositoryMock.findOne.mockResolvedValue(owner);

        // Act
        const result = await service.findById(1);

        // Assert
        expect(result).toBe(owner);
        expect(ownersRepositoryMock.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    // 2. Позитивный тест: успешная регистрация нового владельца
    it('should create and save a new owner when phone is unique', async () => {
        // Arrange
        const dto: CreateOwnerDto = {
            fullName: 'Петрова Анна Сергеевна',
            phone: '+49-177-555-44-33',
            email: 'petrova@example.com',
        };
        const createdOwner = { id: 2, ...dto } as Owner;

        ownersRepositoryMock.findOne.mockResolvedValue(null);
        ownersRepositoryMock.create.mockReturnValue(createdOwner);
        ownersRepositoryMock.save.mockResolvedValue(createdOwner);

        // Act
        const result = await service.create(dto);

        // Assert
        expect(result).toEqual(createdOwner);
        expect(ownersRepositoryMock.findOne).toHaveBeenCalledWith({ where: { phone: dto.phone } });
        expect(ownersRepositoryMock.create).toHaveBeenCalledWith(dto);
        expect(ownersRepositoryMock.save).toHaveBeenCalledWith(createdOwner);
    });

    // 3. Негативный тест: владелец с указанным id не найден
    it('should throw OwnerNotFoundException when owner does not exist', async () => {
        // Arrange
        ownersRepositoryMock.findOne.mockResolvedValue(null);

        // Act & Assert
        await expect(service.findById(999)).rejects.toThrow(OwnerNotFoundException);
        expect(ownersRepositoryMock.findOne).toHaveBeenCalledWith({ where: { id: 999 } });
    });

    // 4. Негативный тест: попытка создать владельца с уже существующим телефоном
    it('should throw OwnerAlreadyExistsException and not save when phone already exists', async () => {
        // Arrange
        const dto: CreateOwnerDto = {
            fullName: 'Дубликат Клиент',
            phone: '+49-177-700-81-94',
            email: 'dup@example.com',
        };
        const existingOwner = { id: 1, ...dto } as Owner;

        ownersRepositoryMock.findOne.mockResolvedValue(existingOwner);

        // Act & Assert
        await expect(service.create(dto)).rejects.toThrow(OwnerAlreadyExistsException);
        expect(ownersRepositoryMock.save).not.toHaveBeenCalled();
    });
});