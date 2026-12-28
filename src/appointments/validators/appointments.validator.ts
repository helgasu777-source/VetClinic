export class AppointmentsValidator {
    // Проверка 1: запись возможна только в рабочие часы клиники (с 09:00 до 20:00)
    validateWorkingHours(dateValue: Date | string): void {
        const date = new Date(dateValue);
        if (isNaN(date.getTime())) {
            throw new Error('Некорректный формат даты и времени приёма');
        }

        const hours = date.getHours();
        if (hours < 9 || hours >= 20) {
            throw new Error('Запись на приём возможна только в рабочие часы клиники: с 09:00 до 20:00');
        }
    }

    // Проверка 2: если заметка передана, она не должна быть слишком короткой
    validateNotes(notes?: string): void {
        if (notes !== undefined && notes !== null && notes.trim().length > 0 && notes.trim().length < 3) {
            throw new Error('Заметка к приёму должна содержать минимум 3 символа');
        }
    }
}