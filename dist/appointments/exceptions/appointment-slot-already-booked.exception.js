"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentSlotAlreadyBookedException = void 0;
const common_1 = require("@nestjs/common");
class AppointmentSlotAlreadyBookedException extends common_1.ConflictException {
    constructor(vetClinicId, date) {
        super(`Time slot ${new Date(date).toISOString()} in vet clinic ${vetClinicId} is already booked`);
    }
}
exports.AppointmentSlotAlreadyBookedException = AppointmentSlotAlreadyBookedException;
//# sourceMappingURL=appointment-slot-already-booked.exception.js.map