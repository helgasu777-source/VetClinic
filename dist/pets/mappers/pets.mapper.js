"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetsMapper = void 0;
const common_1 = require("@nestjs/common");
const pet_response_dto_1 = require("../dto/pet-response.dto");
let PetsMapper = class PetsMapper {
    mapToResponseDto(pet) {
        const dto = new pet_response_dto_1.PetResponseDto();
        dto.id = pet.id;
        dto.name = pet.name;
        dto.species = pet.species;
        dto.ownerId = pet.ownerId;
        return dto;
    }
    mapToResponseDtoList(pets) {
        return pets.map((pet) => this.mapToResponseDto(pet));
    }
};
exports.PetsMapper = PetsMapper;
exports.PetsMapper = PetsMapper = __decorate([
    (0, common_1.Injectable)()
], PetsMapper);
//# sourceMappingURL=pets.mapper.js.map