"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class AppointmentNotFoundException extends common_1.NotFoundException {
    constructor(id) {
        super(`Appointment with id ${id} was not found`);
    }
}
exports.AppointmentNotFoundException = AppointmentNotFoundException;
//# sourceMappingURL=appointment-not-found.exception.js.map