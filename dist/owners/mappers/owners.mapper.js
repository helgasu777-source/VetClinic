"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OwnersMapper = void 0;
const common_1 = require("@nestjs/common");
const owner_response_dto_1 = require("../dto/owner-response.dto");
let OwnersMapper = class OwnersMapper {
    mapToResponseDto(owner) {
        const dto = new owner_response_dto_1.OwnerResponseDto();
        dto.id = owner.id;
        dto.fullName = owner.fullName;
        dto.phone = owner.phone;
        return dto;
    }
    mapToResponseDtoList(owners) {
        return owners.map((owner) => this.mapToResponseDto(owner));
    }
};
exports.OwnersMapper = OwnersMapper;
exports.OwnersMapper = OwnersMapper = __decorate([
    (0, common_1.Injectable)()
], OwnersMapper);
//# sourceMappingURL=owners.mapper.js.map