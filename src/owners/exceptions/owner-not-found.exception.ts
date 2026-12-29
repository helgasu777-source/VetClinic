import { NotFoundException } from '@nestjs/common';

export class OwnerNotFoundException extends NotFoundException {
    constructor(id: number) {
        super(`Owner with id ${id} was not found`);
    }
}