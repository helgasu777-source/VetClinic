import { Inject, Injectable } from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Repository } from 'typeorm';
import { CreateVetClinicDto } from './dto/create-vet-clinic.dto';
import { VetClinic } from './entities/vet-clinic.entity';
import { VetClinicAlreadyExistsException } from './exceptions/vet-clinic-already-exists.exception';
import { VetClinicNotFoundException } from './exceptions/vet-clinic-not-found.exception';

@Injectable()
export class VetClinicsService {
    constructor(
        @InjectRepository(VetClinic)
        private readonly vetClinicsRepository: Repository<VetClinic>,
        @Inject(WINSTON_MODULE_NEST_PROVIDER)
        private readonly logger: LoggerService,
    ) {}

    async findAll(): Promise<VetClinic[]> {
        this.logger.debug?.('Fetching all vet clinics from database', VetClinicsService.name);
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
        const existingClinic = await this.vetClinicsRepository.findOne({
            where: { address: dto.address },
        });
        if (existingClinic) {
            this.logger.warn(
                `Duplicate vet clinic creation attempt at existing address (clinicId=${existingClinic.id})`,
                VetClinicsService.name,
            );
            throw new VetClinicAlreadyExistsException(dto.address);
        }

        const clinic = this.vetClinicsRepository.create(dto);
        const savedClinic = await this.vetClinicsRepository.save(clinic);

        this.logger.log(
            `Vet clinic ${savedClinic.id} ("${savedClinic.name}") was opened`,
            VetClinicsService.name,
        );
        return savedClinic;
    }
}