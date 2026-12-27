import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { AppointmentStatus } from './enums/appointment-status.enum';

@Injectable()
export class AppointmentsService {
    constructor(
        @InjectRepository(Appointment)
        private readonly appointmentsRepository: Repository<Appointment>,
    ) {}

    // Получить список всех записей на приём из PostgreSQL
    async findAll(): Promise<Appointment[]> {
        return this.appointmentsRepository.find();
    }

    // Найти одну запись на приём по ID
    async findById(id: number): Promise<Appointment | null> {
        return this.appointmentsRepository.findOne({ where: { id } });
    }

    // Кастомный метод из ДЗ №09
    async findScheduledAppointments(): Promise<Appointment[]> {
        return this.appointmentsRepository.find({
            where: { status: AppointmentStatus.SCHEDULED },
        });
    }
}