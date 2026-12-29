import { ConflictException } from '@nestjs/common';
export declare class OwnerAlreadyExistsException extends ConflictException {
    constructor(phone: string);
}
