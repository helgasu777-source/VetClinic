"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkingHoursConstraint = void 0;
const class_validator_1 = require("class-validator");
const appointments_validator_1 = require("./appointments.validator");
let WorkingHoursConstraint = class WorkingHoursConstraint {
    validator = new appointments_validator_1.AppointmentsValidator();
    errorMessage = 'Некорректное время приёма';
    validate(value) {
        try {
            this.validator.validateWorkingHours(value);
            return true;
        }
        catch (error) {
            this.errorMessage = error instanceof Error ? error.message : 'Некорректное время приёма';
            return false;
        }
    }
    defaultMessage(args) {
        return this.errorMessage;
    }
};
exports.WorkingHoursConstraint = WorkingHoursConstraint;
exports.WorkingHoursConstraint = WorkingHoursConstraint = __decorate([
    (0, class_validator_1.ValidatorConstraint)({ name: 'WorkingHoursConstraint', async: false })
], WorkingHoursConstraint);
//# sourceMappingURL=working-hours.constraint.js.map