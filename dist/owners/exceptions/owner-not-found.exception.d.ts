import { NotFoundException } from '@nestjs/common';
export declare class OwnerNotFoundException extends NotFoundException {
    constructor(id: number);
}
