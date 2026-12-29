import { NotFoundException } from '@nestjs/common';
export declare class AppointmentNotFoundException extends NotFoundException {
    constructor(id: number);
}
