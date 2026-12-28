import { Appointment } from '../entities/appointment.entity';
import { AppointmentResponseDto } from '../dto/appointment-response.dto';
export declare class AppointmentsMapper {
    mapToResponseDto(appointment: Appointment): AppointmentResponseDto;
    mapToResponseDtoList(appointments: Appointment[]): AppointmentResponseDto[];
}
