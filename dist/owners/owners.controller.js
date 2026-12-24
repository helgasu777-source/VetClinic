"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnersController = void 0;
const common_1 = require("@nestjs/common");
const owner_entity_1 = require("./entities/owner.entity");
let OwnersController = class OwnersController {
    getAll() {
        const owner1 = new owner_entity_1.Owner();
        owner1.id = 1;
        owner1.fullName = 'Иванов Иван Иванович';
        owner1.phone = '+7-999-111-22-33';
        owner1.email = 'ivanov@example.com';
        const owner2 = new owner_entity_1.Owner();
        owner2.id = 2;
        owner2.fullName = 'Петрова Анна Сергеевна';
        owner2.phone = '+7-999-444-55-66';
        owner2.email = 'petrova@example.com';
        return [owner1, owner2];
    }
    getById(id) {
        const owner = new owner_entity_1.Owner();
        owner.id = Number(id);
        owner.fullName = 'Иванов Иван Иванович';
        owner.phone = '+7-999-111-22-33';
        owner.email = 'ivanov@example.com';
        return owner;
    }
    create(newOwner) {
        newOwner.id = 3;
        return newOwner;
    }
};
exports.OwnersController = OwnersController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Array)
], OwnersController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", owner_entity_1.Owner)
], OwnersController.prototype, "getById", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [owner_entity_1.Owner]),
    __metadata("design:returntype", owner_entity_1.Owner)
], OwnersController.prototype, "create", null);
exports.OwnersController = OwnersController = __decorate([
    (0, common_1.Controller)('owners')
], OwnersController);
//# sourceMappingURL=owners.controller.js.map