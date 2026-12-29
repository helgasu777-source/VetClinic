"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PetsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetsService = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const common_1 = require("@nestjs/common");
const nest_winston_1 = require("nest-winston");
const typeorm_2 = require("typeorm");
const owner_entity_1 = require("../owners/entities/owner.entity");
const owner_not_found_exception_1 = require("../owners/exceptions/owner-not-found.exception");
const pet_entity_1 = require("./entities/pet.entity");
const pet_birth_date_in_future_exception_1 = require("./exceptions/pet-birth-date-in-future.exception");
const pet_not_found_exception_1 = require("./exceptions/pet-not-found.exception");
let PetsService = PetsService_1 = class PetsService {
    petsRepository;
    ownersRepository;
    logger;
    constructor(petsRepository, ownersRepository, logger) {
        this.petsRepository = petsRepository;
        this.ownersRepository = ownersRepository;
        this.logger = logger;
    }
    async findAll() {
        this.logger.debug?.('Fetching all pets from database', PetsService_1.name);
        return this.petsRepository.find();
    }
    async findById(id) {
        const pet = await this.petsRepository.findOne({ where: { id } });
        if (!pet) {
            throw new pet_not_found_exception_1.PetNotFoundException(id);
        }
        return pet;
    }
    async create(dto) {
        if (new Date(dto.birthDate) > new Date()) {
            this.logger.warn(`Invalid birthDate provided for new pet`, PetsService_1.name);
            throw new pet_birth_date_in_future_exception_1.PetBirthDateInFutureException();
        }
        const owner = await this.ownersRepository.findOne({ where: { id: dto.ownerId } });
        if (!owner) {
            throw new owner_not_found_exception_1.OwnerNotFoundException(dto.ownerId);
        }
        const pet = this.petsRepository.create(dto);
        const savedPet = await this.petsRepository.save(pet);
        this.logger.log(`Pet ${savedPet.id} (${savedPet.species}) was registered for owner ${savedPet.ownerId}`, PetsService_1.name);
        return savedPet;
    }
};
exports.PetsService = PetsService;
exports.PetsService = PetsService = PetsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(pet_entity_1.Pet)),
    __param(1, (0, typeorm_1.InjectRepository)(owner_entity_1.Owner)),
    __param(2, (0, common_1.Inject)(nest_winston_1.WINSTON_MODULE_NEST_PROVIDER)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository, Object])
], PetsService);
//# sourceMappingURL=pets.service.js.map