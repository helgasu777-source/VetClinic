import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { AppointmentStatus } from '../enums/appointment-status.enum';

@Entity('appointments')
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'timestamp' })
    appointmentDate: Date;

    @Column({
        type: 'enum',
        enum: AppointmentStatus,
        default: AppointmentStatus.SCHEDULED,
    })
    status: AppointmentStatus;

    @Column({ nullable: true })
    notes: string;

    @Column()
    petId: number;

    @Column()
    vetClinicId: number;
}