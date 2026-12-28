import { ApiProperty } from '@nestjs/swagger';
import { AppointmentStatus } from '../enums/appointment-status.enum';

export class AppointmentResponseDto {
    @ApiProperty({ example: 1, description: 'Уникальный идентификатор записи' })
    id: number;

    @ApiProperty({ example: '2026-12-30T15:00:00', description: 'Дата и время приёма' })
    appointmentDate: Date;

    @ApiProperty({ enum: AppointmentStatus, example: AppointmentStatus.SCHEDULED, description: 'Статус приёма' })
    status: AppointmentStatus;

    @ApiProperty({ example: 'Плановая вакцинация', description: 'Заметки' })
    notes: string;

    @ApiProperty({ example: 1, description: 'ID питомца' })
    petId: number;

    @ApiProperty({ example: 1, description: 'ID клиники' })
    vetClinicId: number;
}