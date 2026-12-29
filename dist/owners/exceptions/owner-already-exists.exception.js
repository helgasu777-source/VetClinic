"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnerAlreadyExistsException = void 0;
const common_1 = require("@nestjs/common");
class OwnerAlreadyExistsException extends common_1.ConflictException {
    constructor(phone) {
        super(`Owner with phone ${phone} already exists`);
    }
}
exports.OwnerAlreadyExistsException = OwnerAlreadyExistsException;
//# sourceMappingURL=owner-already-exists.exception.js.map