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
exports.VetClinicsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const vet_clinic_entity_1 = require("./entities/vet-clinic.entity");
const vet_clinic_not_found_exception_1 = require("./exceptions/vet-clinic-not-found.exception");
const vet_clinic_already_exists_exception_1 = require("./exceptions/vet-clinic-already-exists.exception");
let VetClinicsService = class VetClinicsService {
    vetClinicsRepository;
    constructor(vetClinicsRepository) {
        this.vetClinicsRepository = vetClinicsRepository;
    }
    async findAll() {
        return this.vetClinicsRepository.find();
    }
    async findById(id) {
        const clinic = await this.vetClinicsRepository.findOne({ where: { id } });
        if (!clinic) {
            throw new vet_clinic_not_found_exception_1.VetClinicNotFoundException(id);
        }
        return clinic;
    }
    async create(dto) {
        const existingClinic = await this.vetClinicsRepository.findOne({ where: { address: dto.address } });
        if (existingClinic) {
            throw new vet_clinic_already_exists_exception_1.VetClinicAlreadyExistsException(dto.address);
        }
        const clinic = this.vetClinicsRepository.create(dto);
        return this.vetClinicsRepository.save(clinic);
    }
};
exports.VetClinicsService = VetClinicsService;
exports.VetClinicsService = VetClinicsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(vet_clinic_entity_1.VetClinic)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], VetClinicsService);
//# sourceMappingURL=vet-clinics.service.js.map