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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePetDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const pet_species_enum_1 = require("../enums/pet-species.enum");
class CreatePetDto {
    name;
    species;
    birthDate;
    ownerId;
}
exports.CreatePetDto = CreatePetDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Барсик', description: 'Кличка питомца' }),
    (0, class_validator_1.IsString)({ message: 'Кличка должна быть строкой' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Кличка не может быть пустой' }),
    (0, class_validator_1.MinLength)(2, { message: 'Кличка должна содержать минимум 2 символа' }),
    __metadata("design:type", String)
], CreatePetDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: pet_species_enum_1.PetSpecies, example: pet_species_enum_1.PetSpecies.CAT, description: 'Вид животного' }),
    (0, class_validator_1.IsEnum)(pet_species_enum_1.PetSpecies, { message: 'Недопустимый вид животного (DOG, CAT, BIRD, RODENT, OTHER)' }),
    __metadata("design:type", String)
], CreatePetDto.prototype, "species", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2022-05-10', description: 'Дата рождения питомца' }),
    (0, class_validator_1.IsDateString)({}, { message: 'Дата рождения должна быть в формате YYYY-MM-DD' }),
    __metadata("design:type", Date)
], CreatePetDto.prototype, "birthDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID владельца' }),
    (0, class_validator_1.IsInt)({ message: 'ID владельца должен быть целым числом' }),
    (0, class_validator_1.IsPositive)({ message: 'ID владельца должен быть положительным числом' }),
    __metadata("design:type", Number)
], CreatePetDto.prototype, "ownerId", void 0);
//# sourceMappingURL=create-pet.dto.js.map