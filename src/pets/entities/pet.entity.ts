import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { PetSpecies } from '../enums/pet-species.enum';

@Entity('pets')
export class Pet {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({
        type: 'enum',
        enum: PetSpecies,
        default: PetSpecies.OTHER,
    })
    species: PetSpecies;

    @Column({ type: 'timestamp' })
    birthDate: Date;

    @Column()
    ownerId: number;
}