import { ConflictException } from '@nestjs/common';
export declare class AppointmentSlotAlreadyBookedException extends ConflictException {
    constructor(vetClinicId: number, date: Date | string);
}
