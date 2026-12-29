import { AppointmentsService } from './appointments.service';
import { AppointmentsMapper } from './mappers/appointments.mapper';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentResponseDto } from './dto/appointment-response.dto';
export declare class AppointmentsController {
    private readonly appointmentsService;
    private readonly appointmentsMapper;
    constructor(appointmentsService: AppointmentsService, appointmentsMapper: AppointmentsMapper);
    findAll(): Promise<AppointmentResponseDto[]>;
    findById(id: number): Promise<AppointmentResponseDto>;
    create(createAppointmentDto: CreateAppointmentDto): Promise<AppointmentResponseDto>;
}
