import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('vet_clinics')
export class VetClinic {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    address: string;

    @Column()
    phone: string;
}