import { BadRequestException } from '@nestjs/common';

export class PetBirthDateInFutureException extends BadRequestException {
    constructor() {
        super('Pet birth date cannot be in the future');
    }
}