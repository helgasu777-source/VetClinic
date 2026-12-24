"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VetClinicsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const vet_clinics_controller_1 = require("./vet-clinics.controller");
const vet_clinic_entity_1 = require("./entities/vet-clinic.entity");
const vet_clinics_service_1 = __importDefault(require("./vet-clinics.service"));
let VetClinicsModule = class VetClinicsModule {
};
exports.VetClinicsModule = VetClinicsModule;
exports.VetClinicsModule = VetClinicsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([vet_clinic_entity_1.VetClinic])],
        controllers: [vet_clinics_controller_1.VetClinicsController],
        providers: [vet_clinics_service_1.default],
    })
], VetClinicsModule);
//# sourceMappingURL=vet-clinics.module.js.map