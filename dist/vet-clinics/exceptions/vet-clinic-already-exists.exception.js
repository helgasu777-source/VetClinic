"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VetClinicAlreadyExistsException = void 0;
const common_1 = require("@nestjs/common");
class VetClinicAlreadyExistsException extends common_1.ConflictException {
    constructor(address) {
        super(`Vet clinic at address "${address}" already exists`);
    }
}
exports.VetClinicAlreadyExistsException = VetClinicAlreadyExistsException;
//# sourceMappingURL=vet-clinic-already-exists.exception.js.map