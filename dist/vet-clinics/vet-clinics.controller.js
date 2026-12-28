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
exports.VetClinicsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const vet_clinics_service_1 = require("./vet-clinics.service");
const vet_clinics_mapper_1 = require("./mappers/vet-clinics.mapper");
const create_vet_clinic_dto_1 = require("./dto/create-vet-clinic.dto");
const vet_clinic_response_dto_1 = require("./dto/vet-clinic-response.dto");
const vet_clinic_entity_1 = require("./entities/vet-clinic.entity");
let VetClinicsController = class VetClinicsController {
    vetClinicsService;
    vetClinicsMapper;
    constructor(vetClinicsService, vetClinicsMapper) {
        this.vetClinicsService = vetClinicsService;
        this.vetClinicsMapper = vetClinicsMapper;
    }
    async findAll() {
        const clinics = await this.vetClinicsService.findAll();
        return this.vetClinicsMapper.mapToResponseDtoList(clinics);
    }
    async findById(id) {
        const clinic = await this.vetClinicsService.findById(id);
        if (!clinic) {
            throw new common_1.NotFoundException(`Клиника с id=${id} не найдена`);
        }
        return this.vetClinicsMapper.mapToResponseDto(clinic);
    }
    create(createClinicDto) {
        const clinic = new vet_clinic_entity_1.VetClinic();
        clinic.id = 3;
        clinic.name = createClinicDto.name;
        clinic.address = createClinicDto.address;
        clinic.phone = createClinicDto.phone;
        return this.vetClinicsMapper.mapToResponseDto(clinic);
    }
};
exports.VetClinicsController = VetClinicsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiResponse)({ status: 200, type: [vet_clinic_response_dto_1.VetClinicResponseDto] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VetClinicsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiResponse)({ status: 200, type: vet_clinic_response_dto_1.VetClinicResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], VetClinicsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiResponse)({ status: 201, type: vet_clinic_response_dto_1.VetClinicResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_vet_clinic_dto_1.CreateVetClinicDto]),
    __metadata("design:returntype", vet_clinic_response_dto_1.VetClinicResponseDto)
], VetClinicsController.prototype, "create", null);
exports.VetClinicsController = VetClinicsController = __decorate([
    (0, swagger_1.ApiTags)('VetClinics (Ветеринарные клиники)'),
    (0, common_1.Controller)('vet-clinics'),
    __metadata("design:paramtypes", [vet_clinics_service_1.VetClinicsService,
        vet_clinics_mapper_1.VetClinicsMapper])
], VetClinicsController);
//# sourceMappingURL=vet-clinics.controller.js.map