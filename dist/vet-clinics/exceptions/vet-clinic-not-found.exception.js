"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VetClinicNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class VetClinicNotFoundException extends common_1.NotFoundException {
    constructor(id) {
        super(`Vet clinic with id ${id} was not found`);
    }
}
exports.VetClinicNotFoundException = VetClinicNotFoundException;
//# sourceMappingURL=vet-clinic-not-found.exception.js.map