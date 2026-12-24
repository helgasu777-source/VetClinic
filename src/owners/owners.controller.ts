import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Owner } from './entities/owner.entity';

// @Controller('owners') означает, что все запросы сюда начинаются с http://localhost:3000/owners
@Controller('owners')
export class OwnersController {
    // Обрабатывает GET http://localhost:3000/owners
    @Get()
    getAll(): Owner[] {
        const owner1 = new Owner();
        owner1.id = 1;
        owner1.fullName = 'Иванов Иван Иванович';
        owner1.phone = '+7-999-111-22-33';
        owner1.email = 'ivanov@example.com';

        const owner2 = new Owner();
        owner2.id = 2;
        owner2.fullName = 'Петрова Анна Сергеевна';
        owner2.phone = '+7-999-444-55-66';
        owner2.email = 'petrova@example.com';

        return [owner1, owner2];
    }

    // Обрабатывает GET http://localhost:3000/owners/1 (или любой другой id)
    @Get(':id')
    getById(@Param('id') id: string): Owner {
        const owner = new Owner();
        owner.id = Number(id); // Превращаем строку из URL в число
        owner.fullName = 'Иванов Иван Иванович';
        owner.phone = '+7-999-111-22-33';
        owner.email = 'ivanov@example.com';
        return owner;
    }

    // Обрабатывает POST http://localhost:3000/owners
    @Post()
    create(@Body() newOwner: Owner): Owner {
        // @Body() забирает JSON, который мы отправили в Postman, и кладёт в переменную newOwner
        newOwner.id = 3; // Имитируем присвоение id базой данных
        return newOwner;
    }
}