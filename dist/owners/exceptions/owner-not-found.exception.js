"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnerNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class OwnerNotFoundException extends common_1.NotFoundException {
    constructor(id) {
        super(`Owner with id ${id} was not found`);
    }
}
exports.OwnerNotFoundException = OwnerNotFoundException;
//# sourceMappingURL=owner-not-found.exception.js.map