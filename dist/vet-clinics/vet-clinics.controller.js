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
const vet_clinic_entity_1 = require("./entities/vet-clinic.entity");
let VetClinicsController = class VetClinicsController {
    getAll() {
        const clinic1 = new vet_clinic_entity_1.VetClinic();
        clinic1.id = 1;
        clinic1.name = 'VetClinic Центральная';
        clinic1.address = 'ул. Ленина, д. 10';
        clinic1.phone = '+7-495-100-20-30';
        const clinic2 = new vet_clinic_entity_1.VetClinic();
        clinic2.id = 2;
        clinic2.name = 'VetClinic Северная';
        clinic2.address = 'пр-т Мира, д. 45';
        clinic2.phone = '+7-495-400-50-60';
        return [clinic1, clinic2];
    }
    getById(id) {
        const clinic = new vet_clinic_entity_1.VetClinic();
        clinic.id = Number(id);
        clinic.name = 'VetClinic Центральная';
        clinic.address = 'ул. Ленина, д. 10';
        clinic.phone = '+7-495-100-20-30';
        return clinic;
    }
    create(newClinic) {
        newClinic.id = 3;
        return newClinic;
    }
};
exports.VetClinicsController = VetClinicsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Array)
], VetClinicsController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", vet_clinic_entity_1.VetClinic)
], VetClinicsController.prototype, "getById", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [vet_clinic_entity_1.VetClinic]),
    __metadata("design:returntype", vet_clinic_entity_1.VetClinic)
], VetClinicsController.prototype, "create", null);
exports.VetClinicsController = VetClinicsController = __decorate([
    (0, common_1.Controller)('vet-clinics')
], VetClinicsController);
//# sourceMappingURL=vet-clinics.controller.js.map