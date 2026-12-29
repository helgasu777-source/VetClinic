"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class PetNotFoundException extends common_1.NotFoundException {
    constructor(id) {
        super(`Pet with id ${id} was not found`);
    }
}
exports.PetNotFoundException = PetNotFoundException;
//# sourceMappingURL=pet-not-found.exception.js.map