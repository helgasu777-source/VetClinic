import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { AppointmentStatus } from './enums/appointment-status.enum';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentNotFoundException } from './exceptions/appointment-not-found.exception';
import { AppointmentSlotAlreadyBookedException } from './exceptions/appointment-slot-already-booked.exception';
import { Pet } from '../pets/entities/pet.entity';
import { VetClinic } from '../vet-clinics/entities/vet-clinic.entity';
import { PetNotFoundException } from '../pets/exceptions/pet-not-found.exception';
import { VetClinicNotFoundException } from '../vet-clinics/exceptions/vet-clinic-not-found.exception';

@Injectable()
export class AppointmentsService {
    constructor(
        @InjectRepository(Appointment)
        private readonly appointmentsRepository: Repository<Appointment>,
        @InjectRepository(Pet)
        private readonly petsRepository: Repository<Pet>,
        @InjectRepository(VetClinic)
        private readonly vetClinicsRepository: Repository<VetClinic>,
    ) {}

    async findAll(): Promise<Appointment[]> {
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
            throw new AppointmentSlotAlreadyBookedException(dto.vetClinicId, appointmentDate);
        }

        const appointment = this.appointmentsRepository.create({
            ...dto,
            appointmentDate,
            status: AppointmentStatus.SCHEDULED,
        });
        return this.appointmentsRepository.save(appointment);
    }
}