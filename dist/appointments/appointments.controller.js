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
exports.AppointmentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const appointments_service_1 = require("./appointments.service");
const appointments_mapper_1 = require("./mappers/appointments.mapper");
const create_appointment_dto_1 = require("./dto/create-appointment.dto");
const appointment_response_dto_1 = require("./dto/appointment-response.dto");
const appointment_entity_1 = require("./entities/appointment.entity");
const appointment_status_enum_1 = require("./enums/appointment-status.enum");
let AppointmentsController = class AppointmentsController {
    appointmentsService;
    appointmentsMapper;
    constructor(appointmentsService, appointmentsMapper) {
        this.appointmentsService = appointmentsService;
        this.appointmentsMapper = appointmentsMapper;
    }
    async findAll() {
        const appointments = await this.appointmentsService.findAll();
        return this.appointmentsMapper.mapToResponseDtoList(appointments);
    }
    async findById(id) {
        const appointment = await this.appointmentsService.findById(id);
        if (!appointment) {
            throw new common_1.NotFoundException(`Запись на приём с id=${id} не найдена`);
        }
        return this.appointmentsMapper.mapToResponseDto(appointment);
    }
    create(createAppointmentDto) {
        const appointment = new appointment_entity_1.Appointment();
        appointment.id = 3;
        appointment.appointmentDate = createAppointmentDto.appointmentDate;
        appointment.status = appointment_status_enum_1.AppointmentStatus.SCHEDULED;
        appointment.notes = createAppointmentDto.notes;
        appointment.petId = createAppointmentDto.petId;
        appointment.vetClinicId = createAppointmentDto.vetClinicId;
        return this.appointmentsMapper.mapToResponseDto(appointment);
    }
};
exports.AppointmentsController = AppointmentsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiResponse)({ status: 200, type: [appointment_response_dto_1.AppointmentResponseDto] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AppointmentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiResponse)({ status: 200, type: appointment_response_dto_1.AppointmentResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AppointmentsController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiResponse)({ status: 201, type: appointment_response_dto_1.AppointmentResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_appointment_dto_1.CreateAppointmentDto]),
    __metadata("design:returntype", appointment_response_dto_1.AppointmentResponseDto)
], AppointmentsController.prototype, "create", null);
exports.AppointmentsController = AppointmentsController = __decorate([
    (0, swagger_1.ApiTags)('Appointments (Записи на приём)'),
    (0, common_1.Controller)('appointments'),
    __metadata("design:paramtypes", [appointments_service_1.AppointmentsService,
        appointments_mapper_1.AppointmentsMapper])
], AppointmentsController);
//# sourceMappingURL=appointments.controller.js.map