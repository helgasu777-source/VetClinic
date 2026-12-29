import { ConflictException } from '@nestjs/common';

export class VetClinicAlreadyExistsException extends ConflictException {
    constructor(address: string) {
        super(`Vet clinic at address "${address}" already exists`);
    }
}