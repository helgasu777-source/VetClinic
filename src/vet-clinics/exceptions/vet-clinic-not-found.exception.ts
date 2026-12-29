import { NotFoundException } from '@nestjs/common';

export class VetClinicNotFoundException extends NotFoundException {
    constructor(id: number) {
        super(`Vet clinic with id ${id} was not found`);
    }
}