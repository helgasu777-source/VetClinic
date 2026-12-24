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
const appointment_entity_1 = require("./entities/appointment.entity");
const appointment_status_enum_1 = require("./enums/appointment-status.enum");
let AppointmentsController = class AppointmentsController {
    getAll() {
        const app1 = new appointment_entity_1.Appointment();
        app1.id = 1;
        app1.appointmentDate = new Date('2026-12-25T10:00:00');
        app1.status = appointment_status_enum_1.AppointmentStatus.SCHEDULED;
        app1.notes = 'Плановая ежегодная вакцинация';
        app1.petId = 1;
        app1.vetClinicId = 1;
        const app2 = new appointment_entity_1.Appointment();
        app2.id = 2;
        app2.appointmentDate = new Date('2026-12-25T12:30:00');
        app2.status = appointment_status_enum_1.AppointmentStatus.COMPLETED;
        app2.notes = 'Осмотр лапы после прогулки';
        app2.petId = 2;
        app2.vetClinicId = 2;
        return [app1, app2];
    }
    getById(id) {
        const appointment = new appointment_entity_1.Appointment();
        appointment.id = Number(id);
        appointment.appointmentDate = new Date('2026-12-25T10:00:00');
        appointment.status = appointment_status_enum_1.AppointmentStatus.SCHEDULED;
        appointment.notes = 'Плановая ежегодная вакцинация';
        appointment.petId = 1;
        appointment.vetClinicId = 1;
        return appointment;
    }
    create(newAppointment) {
        newAppointment.id = 3;
        return newAppointment;
    }
};
exports.AppointmentsController = AppointmentsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Array)
], AppointmentsController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", appointment_entity_1.Appointment)
], AppointmentsController.prototype, "getById", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [appointment_entity_1.Appointment]),
    __metadata("design:returntype", appointment_entity_1.Appointment)
], AppointmentsController.prototype, "create", null);
exports.AppointmentsController = AppointmentsController = __decorate([
    (0, common_1.Controller)('appointments')
], AppointmentsController);
//# sourceMappingURL=appointments.controller.js.map