import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VetClinicsController } from './vet-clinics.controller';
import { VetClinic } from './entities/vet-clinic.entity';
import { VetClinicsService } from './vet-clinics.service';

@Module({
  imports: [TypeOrmModule.forFeature([VetClinic])],
  controllers: [VetClinicsController],
  providers: [VetClinicsService],
})
export class VetClinicsModule {}