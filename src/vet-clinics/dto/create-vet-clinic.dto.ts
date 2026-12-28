import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateVetClinicDto {
    @ApiProperty({ example: 'VetClinic Центральная', description: 'Название филиала' })
    @IsString({ message: 'Название клиники должно быть строкой' })
    @IsNotEmpty({ message: 'Название клиники не может быть пустым' })
    @MinLength(3, { message: 'Название клиники должно быть не короче 3 символов' })
    name: string;

    @ApiProperty({ example: 'ул. Ленина, д. 10', description: 'Адрес клиники' })
    @IsString({ message: 'Адрес должен быть строкой' })
    @IsNotEmpty({ message: 'Адрес не может быть пустым' })
    address: string;

    @ApiProperty({ example: '+49-761-100-20-30', description: 'Телефон регистратуры' })
    @IsString({ message: 'Телефон должен быть строкой' })
    @IsNotEmpty({ message: 'Телефон не может быть пустым' })
    phone: string;
}