import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentsController } from './appointments.controller';
import { AppointmentsService } from './appointments.service';
import { Appointment } from './entities/appointment.entity';
import { AppointmentsMapper } from './mappers/appointments.mapper';
import {Pet} from "../pets/entities/pet.entity";
import {VetClinic} from "../vet-clinics/entities/vet-clinic.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Appointment, Pet, VetClinic])],
  controllers: [AppointmentsController],
  providers: [AppointmentsService, AppointmentsMapper],
})
export class AppointmentsModule {}