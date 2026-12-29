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
var OwnersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnersService = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const common_1 = require("@nestjs/common");
const nest_winston_1 = require("nest-winston");
const typeorm_2 = require("typeorm");
const owner_entity_1 = require("./entities/owner.entity");
const owner_already_exists_exception_1 = require("./exceptions/owner-already-exists.exception");
const owner_not_found_exception_1 = require("./exceptions/owner-not-found.exception");
let OwnersService = OwnersService_1 = class OwnersService {
    ownersRepository;
    logger;
    constructor(ownersRepository, logger) {
        this.ownersRepository = ownersRepository;
        this.logger = logger;
    }
    async findAll() {
        this.logger.debug?.('Fetching all pet owners from database', OwnersService_1.name);
        return this.ownersRepository.find();
    }
    async findById(id) {
        const owner = await this.ownersRepository.findOne({ where: { id } });
        if (!owner) {
            throw new owner_not_found_exception_1.OwnerNotFoundException(id);
        }
        return owner;
    }
    async create(dto) {
        const existingOwner = await this.ownersRepository.findOne({ where: { phone: dto.phone } });
        if (existingOwner) {
            this.logger.warn(`Attempt to register duplicate owner with existing phone (existing ownerId=${existingOwner.id})`, OwnersService_1.name);
            throw new owner_already_exists_exception_1.OwnerAlreadyExistsException(dto.phone);
        }
        const owner = this.ownersRepository.create(dto);
        const savedOwner = await this.ownersRepository.save(owner);
        this.logger.log(`Owner ${savedOwner.id} was registered`, OwnersService_1.name);
        return savedOwner;
    }
};
exports.OwnersService = OwnersService;
exports.OwnersService = OwnersService = OwnersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(owner_entity_1.Owner)),
    __param(1, (0, common_1.Inject)(nest_winston_1.WINSTON_MODULE_NEST_PROVIDER)),
    __metadata("design:paramtypes", [typeorm_2.Repository, Object])
], OwnersService);
//# sourceMappingURL=owners.service.js.map