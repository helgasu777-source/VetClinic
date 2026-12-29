import { ConflictException } from '@nestjs/common';
export declare class VetClinicAlreadyExistsException extends ConflictException {
    constructor(address: string);
}
