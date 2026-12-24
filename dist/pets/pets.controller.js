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
const pet_entity_1 = require("./entities/pet.entity");
const pet_species_enum_1 = require("./enums/pet-species.enum");
let PetsController = class PetsController {
    getAll() {
        const pet1 = new pet_entity_1.Pet();
        pet1.id = 1;
        pet1.name = 'Барсик';
        pet1.species = pet_species_enum_1.PetSpecies.CAT;
        pet1.birthDate = new Date('2022-05-10');
        pet1.ownerId = 1;
        const pet2 = new pet_entity_1.Pet();
        pet2.id = 2;
        pet2.name = 'Рекс';
        pet2.species = pet_species_enum_1.PetSpecies.DOG;
        pet2.birthDate = new Date('2021-08-20');
        pet2.ownerId = 2;
        return [pet1, pet2];
    }
    getById(id) {
        const pet = new pet_entity_1.Pet();
        pet.id = Number(id);
        pet.name = 'Барсик';
        pet.species = pet_species_enum_1.PetSpecies.CAT;
        pet.birthDate = new Date('2022-05-10');
        pet.ownerId = 1;
        return pet;
    }
    create(newPet) {
        newPet.id = 3;
        return newPet;
    }
};
exports.PetsController = PetsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Array)
], PetsController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", pet_entity_1.Pet)
], PetsController.prototype, "getById", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pet_entity_1.Pet]),
    __metadata("design:returntype", pet_entity_1.Pet)
], PetsController.prototype, "create", null);
exports.PetsController = PetsController = __decorate([
    (0, common_1.Controller)('pets')
], PetsController);
//# sourceMappingURL=pets.controller.js.map