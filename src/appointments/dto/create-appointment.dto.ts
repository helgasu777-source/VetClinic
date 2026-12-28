import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional, IsPositive, IsString, MinLength, Validate } from 'class-validator';
import { WorkingHoursConstraint } from '../validators/working-hours.constraint';

export class CreateAppointmentDto {
    @ApiProperty({ example: '2026-12-30T15:00:00', description: 'Дата и время приёма (с 09:00 до 20:00)' })
    @IsDateString({}, { message: 'Дата приёма должна быть в формате ISO (например, 2026-12-30T15:00:00)' })
    @Validate(WorkingHoursConstraint)
    appointmentDate: Date;

    @ApiProperty({ example: 'Плановая вакцинация', description: 'Жалобы или заметки', required: false })
    @IsOptional()
    @IsString({ message: 'Заметки должны быть строкой' })
    @MinLength(3, { message: 'Заметки должны содержать минимум 3 символа' })
    notes: string;

    @ApiProperty({ example: 1, description: 'ID питомца' })
    @IsInt({ message: 'ID питомца должен быть целым числом' })
    @IsPositive({ message: 'ID питомца должен быть положительным числом' })
    petId: number;

    @ApiProperty({ example: 1, description: 'ID клиники' })
    @IsInt({ message: 'ID клиники должен быть целым числом' })
    @IsPositive({ message: 'ID клиники должен быть положительным числом' })
    vetClinicId: number;
}