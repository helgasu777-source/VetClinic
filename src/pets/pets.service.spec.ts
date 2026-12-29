import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { PetsService } from './pets.service';
import { Pet } from './entities/pet.entity';
import { PetSpecies } from './enums/pet-species.enum';
import { CreatePetDto } from './dto/create-pet.dto';
import { PetNotFoundException } from './exceptions/pet-not-found.exception';
import { PetBirthDateInFutureException } from './exceptions/pet-birth-date-in-future.exception';
import { Owner } from '../owners/entities/owner.entity';

describe('PetsService', () => {
    let service: PetsService;

    const petsRepositoryMock = {
        find: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn(),
        save: jest.fn(),
    };

    const ownersRepositoryMock = {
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
                PetsService,
                {
                    provide: getRepositoryToken(Pet),
                    useValue: petsRepositoryMock,
                },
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

        service = module.get<PetsService>(PetsService);
    });

    // 1. Позитивный тест: получение списка всех питомцев
    it('should return all pets', async () => {
        // Arrange
        const pet1 = new Pet();
        pet1.id = 1;
        pet1.name = 'Барсик';
        pet1.species = PetSpecies.CAT;

        const pet2 = new Pet();
        pet2.id = 2;
        pet2.name = 'Рекс';
        pet2.species = PetSpecies.DOG;

        petsRepositoryMock.find.mockResolvedValue([pet1, pet2]);

        // Act
        const result = await service.findAll();

        // Assert
        expect(result).toHaveLength(2);
        expect(result).toEqual([pet1, pet2]);
        expect(petsRepositoryMock.find).toHaveBeenCalledTimes(1);
    });

    // 2. Позитивный тест: успешная регистрация питомца для существующего владельца
    it('should create and save a new pet when data is valid and owner exists', async () => {
        // Arrange
        const dto: CreatePetDto = {
            name: 'Кеша',
            species: PetSpecies.BIRD,
            birthDate: new Date('2023-04-12'),
            ownerId: 1,
        };
        const owner = { id: 1, fullName: 'Иванов И.И.' } as Owner;
        const savedPet = { id: 3, ...dto } as Pet;

        ownersRepositoryMock.findOne.mockResolvedValue(owner);
        petsRepositoryMock.create.mockReturnValue(savedPet);
        petsRepositoryMock.save.mockResolvedValue(savedPet);

        // Act
        const result = await service.create(dto);

        // Assert
        expect(result).toEqual(savedPet);
        expect(ownersRepositoryMock.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
        expect(petsRepositoryMock.save).toHaveBeenCalledWith(savedPet);
    });

    // 3. Негативный тест: питомец с указанным id не найден
    it('should throw PetNotFoundException when pet does not exist', async () => {
        // Arrange
        petsRepositoryMock.findOne.mockResolvedValue(null);

        // Act & Assert
        await expect(service.findById(999)).rejects.toThrow(PetNotFoundException);
        expect(petsRepositoryMock.findOne).toHaveBeenCalledWith({ where: { id: 999 } });
    });

    // 4. Негативный тест: дата рождения питомца указана в будущем
    it('should throw PetBirthDateInFutureException and not save when birthDate is in the future', async () => {
        // Arrange
        const dto: CreatePetDto = {
            name: 'Будущий Кот',
            species: PetSpecies.CAT,
            birthDate: new Date('2035-01-01'),
            ownerId: 1,
        };

        // Act & Assert
        await expect(service.create(dto)).rejects.toThrow(PetBirthDateInFutureException);
        expect(petsRepositoryMock.save).not.toHaveBeenCalled();
    });
});