import { ApiProperty } from '@nestjs/swagger';

export class OwnerResponseDto {
    @ApiProperty({ example: 1, description: 'Уникальный идентификатор владельца' })
    id: number;

    @ApiProperty({ example: 'Иванов Иван Иванович', description: 'ФИО владельца' })
    fullName: string;

    @ApiProperty({ example: '+49-117-777-88-99', description: 'Контактный телефон' })
    phone: string;
}