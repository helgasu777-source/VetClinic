import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VetClinicsController } from './vet-clinics.controller';
import { VetClinicsService } from './vet-clinics.service';
import { VetClinic } from './entities/vet-clinic.entity';
import { VetClinicsMapper } from './mappers/vet-clinics.mapper';

@Module({
  imports: [TypeOrmModule.forFeature([VetClinic])],
  controllers: [VetClinicsController],
  providers: [VetClinicsService, VetClinicsMapper],
})
export class VetClinicsModule {}