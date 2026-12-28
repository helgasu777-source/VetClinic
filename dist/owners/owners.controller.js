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
const swagger_1 = require("@nestjs/swagger");
const owners_service_1 = require("./owners.service");
const owners_mapper_1 = require("./mappers/owners.mapper");
const create_owner_dto_1 = require("./dto/create-owner.dto");
const owner_response_dto_1 = require("./dto/owner-response.dto");
const owner_entity_1 = require("./entities/owner.entity");
let OwnersController = class OwnersController {
    ownersService;
    ownersMapper;
    constructor(ownersService, ownersMapper) {
        this.ownersService = ownersService;
        this.ownersMapper = ownersMapper;
    }
    async findAll() {
        const owners = await this.ownersService.findAll();
        return this.ownersMapper.mapToResponseDtoList(owners);
    }
    async findById(id) {
        const owner = await this.ownersService.findById(id);
        if (!owner) {
            throw new common_1.NotFoundException(`Владелец с id=${id} не найден`);
        }
        return this.ownersMapper.mapToResponseDto(owner);
    }
    create(createOwnerDto) {
        const owner = new owner_entity_1.Owner();
        owner.id = 3;
        owner.fullName = createOwnerDto.fullName;
        owner.phone = createOwnerDto.phone;
        owner.email = createOwnerDto.email;
        return this.ownersMapper.mapToResponseDto(owner);
    }
};
exports.OwnersController = OwnersController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiResponse)({ status: 200, type: [owner_response_dto_1.OwnerResponseDto] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OwnersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiResponse)({ status: 200, type: owner_response_dto_1.OwnerResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], OwnersController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiResponse)({ status: 201, type: owner_response_dto_1.OwnerResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_owner_dto_1.CreateOwnerDto]),
    __metadata("design:returntype", owner_response_dto_1.OwnerResponseDto)
], OwnersController.prototype, "create", null);
exports.OwnersController = OwnersController = __decorate([
    (0, swagger_1.ApiTags)('Owners (Владельцы)'),
    (0, common_1.Controller)('owners'),
    __metadata("design:paramtypes", [owners_service_1.OwnersService,
        owners_mapper_1.OwnersMapper])
], OwnersController);
//# sourceMappingURL=owners.controller.js.map