import { Injectable } from '@nestjs/common';
import { Appointment } from '../entities/appointment.entity';
import { AppointmentResponseDto } from '../dto/appointment-response.dto';

@Injectable()
export class AppointmentsMapper {
    mapToResponseDto(appointment: Appointment): AppointmentResponseDto {
        const dto = new AppointmentResponseDto();
        dto.id = appointment.id;
        dto.appointmentDate = appointment.appointmentDate;
        dto.status = appointment.status;
        dto.notes = appointment.notes;
        dto.petId = appointment.petId;
        dto.vetClinicId = appointment.vetClinicId;
        return dto;
    }

    mapToResponseDtoList(appointments: Appointment[]): AppointmentResponseDto[] {
        return appointments.map((appointment) => this.mapToResponseDto(appointment));
    }
}