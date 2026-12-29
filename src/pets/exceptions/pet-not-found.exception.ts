import { NotFoundException } from '@nestjs/common';

export class PetNotFoundException extends NotFoundException {
    constructor(id: number) {
        super(`Pet with id ${id} was not found`);
    }
}