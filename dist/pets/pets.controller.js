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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const pets_service_1 = require("./pets.service");
const pets_mapper_1 = require("./mappers/pets.mapper");
const create_pet_dto_1 = require("./dto/create-pet.dto");
const pet_response_dto_1 = require("./dto/pet-response.dto");
const pet_entity_1 = require("./entities/pet.entity");
let PetsController = class PetsController {
    petsService;
    petsMapper;
    constructor(petsService, petsMapper) {
        this.petsService = petsService;
        this.petsMapper = petsMapper;
    }
    async findAll() {
        const pets = await this.petsService.findAll();
        return this.petsMapper.mapToResponseDtoList(pets);
    }
    async findById(id) {
        const pet = await this.petsService.findById(id);
        if (!pet) {
            throw new common_1.NotFoundException(`Питомец с id=${id} не найден`);
        }
        return this.petsMapper.mapToResponseDto(pet);
    }
    create(createPetDto) {
        const pet = new pet_entity_1.Pet();
        pet.id = 3;
        pet.name = createPetDto.name;
        pet.species = createPetDto.species;
        pet.birthDate = createPetDto.birthDate;
        pet.ownerId = createPetDto.ownerId;
        return this.petsMapper.mapToResponseDto(pet);
    }
};
exports.PetsController = PetsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiResponse)({ status: 200, type: [pet_response_dto_1.PetResponseDto] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PetsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiResponse)({ status: 200, type: pet_response_dto_1.PetResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PetsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiResponse)({ status: 201, type: pet_response_dto_1.PetResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_pet_dto_1.CreatePetDto]),
    __metadata("design:returntype", pet_response_dto_1.PetResponseDto)
], PetsController.prototype, "create", null);
exports.PetsController = PetsController = __decorate([
    (0, swagger_1.ApiTags)('Pets (Питомцы)'),
    (0, common_1.Controller)('pets'),
    __metadata("design:paramtypes", [pets_service_1.PetsService,
        pets_mapper_1.PetsMapper])
], PetsController);
//# sourceMappingURL=pets.controller.js.map