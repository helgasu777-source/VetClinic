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
exports.CreateVetClinicDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreateVetClinicDto {
    name;
    address;
    phone;
}
exports.CreateVetClinicDto = CreateVetClinicDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'VetClinic Центральная', description: 'Название филиала' }),
    __metadata("design:type", String)
], CreateVetClinicDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'б.Мира, д.110', description: 'Адрес клиники' }),
    __metadata("design:type", String)
], CreateVetClinicDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+49-177-250-81-20', description: 'Телефон регистратуры' }),
    __metadata("design:type", String)
], CreateVetClinicDto.prototype, "phone", void 0);
//# sourceMappingURL=create-vet-clinic.dto.js.map