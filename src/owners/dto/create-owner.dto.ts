import { ApiProperty } from '@nestjs/swagger';

export class CreateOwnerDto {
    @ApiProperty({ example: 'Иванов Иван Иванович', description: 'ФИО владельца' })
    fullName: string;

    @ApiProperty({ example: '+49-117-777-88-99', description: 'Контактный телефон' })
    phone: string;

    @ApiProperty({ example: 'ivanov_new@gmail.com', description: 'Электронная почта' })
    email: string;
}