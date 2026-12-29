import { ConflictException } from '@nestjs/common';

export class AppointmentSlotAlreadyBookedException extends ConflictException {
    constructor(vetClinicId: number, date: Date | string) {
        super(`Time slot ${new Date(date).toISOString()} in vet clinic ${vetClinicId} is already booked`);
    }
}