import { NotFoundException } from '@nestjs/common';
export declare class PetNotFoundException extends NotFoundException {
    constructor(id: number);
}
