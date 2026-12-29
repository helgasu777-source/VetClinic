import { NotFoundException } from '@nestjs/common';

export class AppointmentNotFoundException extends NotFoundException {
    constructor(id: number) {
        super(`Appointment with id ${id} was not found`);
    }
}