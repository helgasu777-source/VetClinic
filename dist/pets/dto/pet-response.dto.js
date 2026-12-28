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
exports.PetResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const pet_species_enum_1 = require("../enums/pet-species.enum");
class PetResponseDto {
    id;
    name;
    species;
    ownerId;
}
exports.PetResponseDto = PetResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'Уникальный идентификатор питомца' }),
    __metadata("design:type", Number)
], PetResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Барсик', description: 'Кличка питомца' }),
    __metadata("design:type", String)
], PetResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: pet_species_enum_1.PetSpecies, example: pet_species_enum_1.PetSpecies.CAT, description: 'Вид животного' }),
    __metadata("design:type", String)
], PetResponseDto.prototype, "species", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID владельца' }),
    __metadata("design:type", Number)
], PetResponseDto.prototype, "ownerId", void 0);
//# sourceMappingURL=pet-response.dto.js.map