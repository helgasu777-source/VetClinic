import { ApiProperty } from '@nestjs/swagger';

export class CreateAppointmentDto {
    @ApiProperty({ example: '2026-12-30T15:00:00', description: 'Дата и время приёма' })
    appointmentDate: Date;

    @ApiProperty({ example: 'Плановая вакцинация', description: 'Жалобы или заметки', required: false })
    notes: string;

    @ApiProperty({ example: 1, description: 'ID питомца' })
    petId: number;

    @ApiProperty({ example: 1, description: 'ID клиники' })
    vetClinicId: number;
}