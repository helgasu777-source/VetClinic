import { ValidationArguments, ValidatorConstraintInterface } from 'class-validator';
export declare class WorkingHoursConstraint implements ValidatorConstraintInterface {
    private readonly validator;
    private errorMessage;
    validate(value: Date | string): boolean;
    defaultMessage(args: ValidationArguments): string;
}
