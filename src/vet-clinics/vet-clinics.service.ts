import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { VetClinic } from './entities/vet-clinic.entity';

@Injectable()
class VetClinicsService {
    constructor(
        @InjectRepository(VetClinic)
        private readonly vetClinicsRepository: Repository<VetClinic>,
    ) {}

    async searchByAddress(addressPart: string): Promise<VetClinic[]> {
        return this.vetClinicsRepository.find({
            where: { address: ILike(`%${addressPart}%`) },
        });
    }
}

export default VetClinicsService