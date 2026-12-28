import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateOwnerDto {
    @ApiProperty({ example: 'Иванов Иван Иванович', description: 'ФИО владельца' })
    @IsString({ message: 'ФИО должно быть строкой' })
    @IsNotEmpty({ message: 'ФИО не может быть пустым' })
    @MinLength(3, { message: 'ФИО должно содержать минимум 3 символа' })
    fullName: string;

    @ApiProperty({ example: '+49-177-700-81-94', description: 'Контактный телефон' })
    @IsString({ message: 'Телефон должен быть строкой' })
    @IsNotEmpty({ message: 'Телефон не может быть пустым' })
    phone: string;

    @ApiProperty({ example: 'ivanov@example.com', description: 'Электронная почта' })
    @IsEmail({}, { message: 'Некорректный формат электронной почты' })
    email: string;
}