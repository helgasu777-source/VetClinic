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
exports.CreateAppointmentDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const working_hours_constraint_1 = require("../validators/working-hours.constraint");
class CreateAppointmentDto {
    appointmentDate;
    notes;
    petId;
    vetClinicId;
}
exports.CreateAppointmentDto = CreateAppointmentDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-12-30T15:00:00', description: 'Дата и время приёма (с 09:00 до 20:00)' }),
    (0, class_validator_1.IsDateString)({}, { message: 'Дата приёма должна быть в формате ISO (например, 2026-12-30T15:00:00)' }),
    (0, class_validator_1.Validate)(working_hours_constraint_1.WorkingHoursConstraint),
    __metadata("design:type", Date)
], CreateAppointmentDto.prototype, "appointmentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Плановая вакцинация', description: 'Жалобы или заметки', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Заметки должны быть строкой' }),
    (0, class_validator_1.MinLength)(3, { message: 'Заметки должны содержать минимум 3 символа' }),
    __metadata("design:type", String)
], CreateAppointmentDto.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID питомца' }),
    (0, class_validator_1.IsInt)({ message: 'ID питомца должен быть целым числом' }),
    (0, class_validator_1.IsPositive)({ message: 'ID питомца должен быть положительным числом' }),
    __metadata("design:type", Number)
], CreateAppointmentDto.prototype, "petId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID клиники' }),
    (0, class_validator_1.IsInt)({ message: 'ID клиники должен быть целым числом' }),
    (0, class_validator_1.IsPositive)({ message: 'ID клиники должен быть положительным числом' }),
    __metadata("design:type", Number)
], CreateAppointmentDto.prototype, "vetClinicId", void 0);
//# sourceMappingURL=create-appointment.dto.js.map