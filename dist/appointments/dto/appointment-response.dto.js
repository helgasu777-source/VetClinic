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
exports.AppointmentResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const appointment_status_enum_1 = require("../enums/appointment-status.enum");
class AppointmentResponseDto {
    id;
    appointmentDate;
    status;
    notes;
    petId;
    vetClinicId;
}
exports.AppointmentResponseDto = AppointmentResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'Уникальный идентификатор записи' }),
    __metadata("design:type", Number)
], AppointmentResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-12-30T15:00:00', description: 'Дата и время приёма' }),
    __metadata("design:type", Date)
], AppointmentResponseDto.prototype, "appointmentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: appointment_status_enum_1.AppointmentStatus, example: appointment_status_enum_1.AppointmentStatus.SCHEDULED, description: 'Статус приёма' }),
    __metadata("design:type", String)
], AppointmentResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Плановая вакцинация', description: 'Заметки' }),
    __metadata("design:type", String)
], AppointmentResponseDto.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID питомца' }),
    __metadata("design:type", Number)
], AppointmentResponseDto.prototype, "petId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'ID клиники' }),
    __metadata("design:type", Number)
], AppointmentResponseDto.prototype, "vetClinicId", void 0);
//# sourceMappingURL=appointment-response.dto.js.map