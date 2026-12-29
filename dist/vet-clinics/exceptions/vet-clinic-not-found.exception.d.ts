import { NotFoundException } from '@nestjs/common';
export declare class VetClinicNotFoundException extends NotFoundException {
    constructor(id: number);
}
