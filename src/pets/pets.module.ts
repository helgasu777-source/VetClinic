import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PetsController } from './pets.controller';
import { PetsService } from './pets.service';
import { Pet } from './entities/pet.entity';
import { PetsMapper } from './mappers/pets.mapper';
import {Owner} from "../owners/entities/owner.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Pet, Owner])],
  controllers: [PetsController],
  providers: [PetsService, PetsMapper],
})
export class PetsModule {}