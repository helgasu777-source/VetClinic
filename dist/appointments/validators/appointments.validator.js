"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsValidator = void 0;
class AppointmentsValidator {
    validateWorkingHours(dateValue) {
        const date = new Date(dateValue);
        if (isNaN(date.getTime())) {
            throw new Error('Некорректный формат даты и времени приёма');
        }
        const hours = date.getHours();
        if (hours < 9 || hours >= 20) {
            throw new Error('Запись на приём возможна только в рабочие часы клиники: с 09:00 до 20:00');
        }
    }
    validateNotes(notes) {
        if (notes !== undefined && notes !== null && notes.trim().length > 0 && notes.trim().length < 3) {
            throw new Error('Заметка к приёму должна содержать минимум 3 символа');
        }
    }
}
exports.AppointmentsValidator = AppointmentsValidator;
//# sourceMappingURL=appointments.validator.js.map