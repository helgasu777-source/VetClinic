import { Module } from '@nestjs/common';
import { VetClinicsController } from './vet-clinics.controller';

@Module({
  controllers: [VetClinicsController]
})
export class VetClinicsModule {}
////Task07