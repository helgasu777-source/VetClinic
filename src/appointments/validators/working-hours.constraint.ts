import {
    ValidationArguments,
    ValidatorConstraint,
    ValidatorConstraintInterface,
} from 'class-validator';
import { AppointmentsValidator } from './appointments.validator';

@ValidatorConstraint({ name: 'WorkingHoursConstraint', async: false })
export class WorkingHoursConstraint implements ValidatorConstraintInterface {
    private readonly validator = new AppointmentsValidator();
    private errorMessage = 'Некорректное время приёма';

    validate(value: Date | string): boolean {
        try {
            this.validator.validateWorkingHours(value);
            return true;
        } catch (error) {
            this.errorMessage = error instanceof Error ? error.message : 'Некорректное время приёма';
            return false;
        }
    }

    defaultMessage(args: ValidationArguments): string {
        return this.errorMessage;
    }
}