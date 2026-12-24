import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('owners')
export class Owner {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    fullName: string;

    @Column()
    phone: string;

    @Column()
    email: string;
}