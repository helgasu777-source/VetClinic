import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { VetClinic } from './entities/vet-clinic.entity';

@Controller('vet-clinics')
export class VetClinicsController {
    @Get()
    getAll(): VetClinic[] {
        const clinic1 = new VetClinic();
        clinic1.id = 1;
        clinic1.name = 'VetClinic Центральная';
        clinic1.address = 'ул. Ленина, д. 10';
        clinic1.phone = '+7-495-100-20-30';

        const clinic2 = new VetClinic();
        clinic2.id = 2;
        clinic2.name = 'VetClinic Северная';
        clinic2.address = 'пр-т Мира, д. 45';
        clinic2.phone = '+7-495-400-50-60';

        return [clinic1, clinic2];
    }

    @Get(':id')
    getById(@Param('id') id: string): VetClinic {
        const clinic = new VetClinic();
        clinic.id = Number(id);
        clinic.name = 'VetClinic Центральная';
        clinic.address = 'ул. Ленина, д. 10';
        clinic.phone = '+7-495-100-20-30';
        return clinic;
    }

    @Post()
    create(@Body() newClinic: VetClinic): VetClinic {
        newClinic.id = 3;
        return newClinic;
    }
}