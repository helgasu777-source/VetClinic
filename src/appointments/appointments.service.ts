import { Inject, Injectable } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Repository } from 'typeorm';
import { Pet } from '../pets/entities/pet.entity';
import { PetNotFoundException } from '../pets/exceptions/pet-not-found.exception';
import { VetClinic } from '../vet-clinics/entities/vet-clinic.entity';
import { VetClinicNotFoundException } from '../vet-clinics/exceptions/vet-clinic-not-found.exception';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { Appointment } from './entities/appointment.entity';
import { AppointmentStatus } from './enums/appointment-status.enum';
import { AppointmentNotFoundException } from './exceptions/appointment-not-found.exception';
import { AppointmentSlotAlreadyBookedException } from './exceptions/appointment-slot-already-booked.exception';

@Injectable()
export class AppointmentsService {
    constructor(
        @InjectRepository(Appointment)
        private readonly appointmentsRepository: Repository<Appointment>,
        @InjectRepository(Pet)
        private readonly petsRepository: Repository<Pet>,
        @InjectRepository(VetClinic)
        private readonly vetClinicsRepository: Repository<VetClinic>,
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
    ) {}

    async findAll(): Promise<Appointment[]> {
        this.logger.debug?.('Fetching all appointments from database', AppointmentsService.name);
        return this.appointmentsRepository.find();
    }

    async findById(id: number): Promise<Appointment> {
        const appointment = await this.appointmentsRepository.findOne({ where: { id } });
        if (!appointment) {
            throw new AppointmentNotFoundException(id);
        }
        return appointment;
    }

    async create(dto: CreateAppointmentDto): Promise<Appointment> {
        const pet = await this.petsRepository.findOne({ where: { id: dto.petId } });
        if (!pet) {
            throw new PetNotFoundException(dto.petId);
        }

        const clinic = await this.vetClinicsRepository.findOne({ where: { id: dto.vetClinicId } });
        if (!clinic) {
            throw new VetClinicNotFoundException(dto.vetClinicId);
        }

        const appointmentDate = new Date(dto.appointmentDate);
        const conflict = await this.appointmentsRepository.findOne({
            where: {
                vetClinicId: dto.vetClinicId,
                appointmentDate,
                status: AppointmentStatus.SCHEDULED,
            },
        });

        if (conflict) {
            this.logger.warn(
                `Slot conflict for vetClinic ${dto.vetClinicId} at ${appointmentDate.toISOString()}`,
                AppointmentsService.name,
            );
            throw new AppointmentSlotAlreadyBookedException(dto.vetClinicId, appointmentDate);
        }

        const appointment = this.appointmentsRepository.create({
            ...dto,
            appointmentDate,
            status: AppointmentStatus.SCHEDULED,
        });
        const savedAppointment = await this.appointmentsRepository.save(appointment);

        this.logger.log(
            `Appointment ${savedAppointment.id} was scheduled for pet ${savedAppointment.petId} at clinic ${savedAppointment.vetClinicId}`,
            AppointmentsService.name,
        );
        return savedAppointment;
    }
}