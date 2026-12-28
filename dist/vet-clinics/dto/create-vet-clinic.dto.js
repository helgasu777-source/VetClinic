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
const class_validator_1 = require("class-validator");
class CreateVetClinicDto {
    name;
    address;
    phone;
}
exports.CreateVetClinicDto = CreateVetClinicDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'VetClinic Центральная', description: 'Название филиала' }),
    (0, class_validator_1.IsString)({ message: 'Название клиники должно быть строкой' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Название клиники не может быть пустым' }),
    (0, class_validator_1.MinLength)(3, { message: 'Название клиники должно быть не короче 3 символов' }),
    __metadata("design:type", String)
], CreateVetClinicDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ул. Ленина, д. 10', description: 'Адрес клиники' }),
    (0, class_validator_1.IsString)({ message: 'Адрес должен быть строкой' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Адрес не может быть пустым' }),
    __metadata("design:type", String)
], CreateVetClinicDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+49-761-100-20-30', description: 'Телефон регистратуры' }),
    (0, class_validator_1.IsString)({ message: 'Телефон должен быть строкой' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Телефон не может быть пустым' }),
    __metadata("design:type", String)
], CreateVetClinicDto.prototype, "phone", void 0);
//# sourceMappingURL=create-vet-clinic.dto.js.map