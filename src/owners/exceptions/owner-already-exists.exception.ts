import { ConflictException } from '@nestjs/common';

export class OwnerAlreadyExistsException extends ConflictException {
    constructor(phone: string) {
        super(`Owner with phone ${phone} already exists`);
    }
}