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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class TenantResponseDto {
    _id;
    name;
    createdAt;
    updatedAt;
    createdBy;
    updatedBy;
}
exports.TenantResponseDto = TenantResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the tenant',
        example: '507f1f77bcf86cd799439011',
    }),
    __metadata("design:type", String)
], TenantResponseDto.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Name of the tenant',
        example: 'Acme Corporation',
    }),
    __metadata("design:type", String)
], TenantResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the tenant was created',
        example: '2025-09-19T10:00:00.000Z',
    }),
    __metadata("design:type", Date)
], TenantResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the tenant was last updated',
        example: '2025-09-19T10:00:00.000Z',
    }),
    __metadata("design:type", Date)
], TenantResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User who created this tenant',
        example: '507f1f77bcf86cd799439012',
    }),
    __metadata("design:type", String)
], TenantResponseDto.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User who last updated this tenant',
        example: '507f1f77bcf86cd799439012',
    }),
    __metadata("design:type", String)
], TenantResponseDto.prototype, "updatedBy", void 0);
//# sourceMappingURL=tenant-response.dto.js.map