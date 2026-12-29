import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VetClinic } from './entities/vet-clinic.entity';
import { CreateVetClinicDto } from './dto/create-vet-clinic.dto';
import { VetClinicNotFoundException } from './exceptions/vet-clinic-not-found.exception';
import { VetClinicAlreadyExistsException } from './exceptions/vet-clinic-already-exists.exception';

@Injectable()
export class VetClinicsService {
    constructor(
        @InjectRepository(VetClinic)
        private readonly vetClinicsRepository: Repository<VetClinic>,
    ) {}

    async findAll(): Promise<VetClinic[]> {
        return this.vetClinicsRepository.find();
    }

    async findById(id: number): Promise<VetClinic> {
        const clinic = await this.vetClinicsRepository.findOne({ where: { id } });
        if (!clinic) {
            throw new VetClinicNotFoundException(id);
        }
        return clinic;
    }

    async create(dto: CreateVetClinicDto): Promise<VetClinic> {
        const existingClinic = await this.vetClinicsRepository.findOne({ where: { address: dto.address } });
        if (existingClinic) {
            throw new VetClinicAlreadyExistsException(dto.address);
        }

        const clinic = this.vetClinicsRepository.create(dto);
        return this.vetClinicsRepository.save(clinic);
    }
}