import { ApiProperty } from '@nestjs/swagger';

export class CreateVetClinicDto {
    @ApiProperty({ example: 'VetClinic Центральная', description: 'Название филиала' })
    name: string;

    @ApiProperty({ example: 'б.Мира, д.110', description: 'Адрес клиники' })
    address: string;

    @ApiProperty({ example: '+49-177-250-81-20', description: 'Телефон регистратуры' })
    phone: string;
}