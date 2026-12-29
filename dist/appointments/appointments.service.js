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
var AppointmentsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const nest_winston_1 = require("nest-winston");
const typeorm_2 = require("typeorm");
const pet_entity_1 = require("../pets/entities/pet.entity");
const pet_not_found_exception_1 = require("../pets/exceptions/pet-not-found.exception");
const vet_clinic_entity_1 = require("../vet-clinics/entities/vet-clinic.entity");
const vet_clinic_not_found_exception_1 = require("../vet-clinics/exceptions/vet-clinic-not-found.exception");
const appointment_entity_1 = require("./entities/appointment.entity");
const appointment_status_enum_1 = require("./enums/appointment-status.enum");
const appointment_not_found_exception_1 = require("./exceptions/appointment-not-found.exception");
const appointment_slot_already_booked_exception_1 = require("./exceptions/appointment-slot-already-booked.exception");
let AppointmentsService = AppointmentsService_1 = class AppointmentsService {
    appointmentsRepository;
    petsRepository;
    vetClinicsRepository;
    logger;
    constructor(appointmentsRepository, petsRepository, vetClinicsRepository, logger) {
        this.appointmentsRepository = appointmentsRepository;
        this.petsRepository = petsRepository;
        this.vetClinicsRepository = vetClinicsRepository;
        this.logger = logger;
    }
    async findAll() {
        this.logger.debug?.('Fetching all appointments from database', AppointmentsService_1.name);
        return this.appointmentsRepository.find();
    }
    async findById(id) {
        const appointment = await this.appointmentsRepository.findOne({ where: { id } });
        if (!appointment) {
            throw new appointment_not_found_exception_1.AppointmentNotFoundException(id);
        }
        return appointment;
    }
    async create(dto) {
        const pet = await this.petsRepository.findOne({ where: { id: dto.petId } });
        if (!pet) {
            throw new pet_not_found_exception_1.PetNotFoundException(dto.petId);
        }
        const clinic = await this.vetClinicsRepository.findOne({ where: { id: dto.vetClinicId } });
        if (!clinic) {
            throw new vet_clinic_not_found_exception_1.VetClinicNotFoundException(dto.vetClinicId);
        }
        const appointmentDate = new Date(dto.appointmentDate);
        const conflict = await this.appointmentsRepository.findOne({
            where: {
                vetClinicId: dto.vetClinicId,
                appointmentDate,
                status: appointment_status_enum_1.AppointmentStatus.SCHEDULED,
            },
        });
        if (conflict) {
            this.logger.warn(`Slot conflict for vetClinic ${dto.vetClinicId} at ${appointmentDate.toISOString()}`, AppointmentsService_1.name);
            throw new appointment_slot_already_booked_exception_1.AppointmentSlotAlreadyBookedException(dto.vetClinicId, appointmentDate);
        }
        const appointment = this.appointmentsRepository.create({
            ...dto,
            appointmentDate,
            status: appointment_status_enum_1.AppointmentStatus.SCHEDULED,
        });
        const savedAppointment = await this.appointmentsRepository.save(appointment);
        this.logger.log(`Appointment ${savedAppointment.id} was scheduled for pet ${savedAppointment.petId} at clinic ${savedAppointment.vetClinicId}`, AppointmentsService_1.name);
        return savedAppointment;
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = AppointmentsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __param(1, (0, typeorm_1.InjectRepository)(pet_entity_1.Pet)),
    __param(2, (0, typeorm_1.InjectRepository)(vet_clinic_entity_1.VetClinic)),
    __param(3, (0, common_1.Inject)(nest_winston_1.WINSTON_MODULE_NEST_PROVIDER)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository, Object])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map