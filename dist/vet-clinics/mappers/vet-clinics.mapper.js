"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VetClinicsMapper = void 0;
const common_1 = require("@nestjs/common");
const vet_clinic_response_dto_1 = require("../dto/vet-clinic-response.dto");
let VetClinicsMapper = class VetClinicsMapper {
    mapToResponseDto(clinic) {
        const dto = new vet_clinic_response_dto_1.VetClinicResponseDto();
        dto.id = clinic.id;
        dto.name = clinic.name;
        dto.address = clinic.address;
        dto.phone = clinic.phone;
        return dto;
    }
    mapToResponseDtoList(clinics) {
        return clinics.map((clinic) => this.mapToResponseDto(clinic));
    }
};
exports.VetClinicsMapper = VetClinicsMapper;
exports.VetClinicsMapper = VetClinicsMapper = __decorate([
    (0, common_1.Injectable)()
], VetClinicsMapper);
//# sourceMappingURL=vet-clinics.mapper.js.map