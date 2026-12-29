"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetBirthDateInFutureException = void 0;
const common_1 = require("@nestjs/common");
class PetBirthDateInFutureException extends common_1.BadRequestException {
    constructor() {
        super('Pet birth date cannot be in the future');
    }
}
exports.PetBirthDateInFutureException = PetBirthDateInFutureException;
//# sourceMappingURL=pet-birth-date-in-future.exception.js.map