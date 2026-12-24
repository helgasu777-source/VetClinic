import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OwnersModule } from './owners/owners.module';
import { PetsModule } from './pets/pets.module';
import { VetClinicsModule } from './vet-clinics/vet-clinics.module';
import { AppointmentsModule } from './appointments/appointments.module';

@Module({
  imports: [OwnersModule, PetsModule, VetClinicsModule, AppointmentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
////Task07
