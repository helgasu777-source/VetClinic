import { ApiProperty } from '@nestjs/swagger';

export class VetClinicResponseDto {
    @ApiProperty({ example: 1, description: 'Уникальный идентификатор клиники' })
    id: number;

    @ApiProperty({ example: 'VetClinic Центральная', description: 'Название филиала' })
    name: string;

    @ApiProperty({ example: 'ул. Ленина, д. 10', description: 'Адрес клиники' })
    address: string;

    @ApiProperty({ example: '+7-495-100-20-30', description: 'Телефон регистратуры' })
    phone: string;
}