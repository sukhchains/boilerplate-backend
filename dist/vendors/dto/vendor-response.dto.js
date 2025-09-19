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
exports.VendorResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class VendorResponseDto {
    _id;
    vendor_code;
    name;
    legal_name;
    tax_id;
    address;
    contact_persons;
    default_lead_time_days;
    payment_terms;
    supported_tax_slabs;
    custom_fields;
    createdAt;
    updatedAt;
}
exports.VendorResponseDto = VendorResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the vendor',
        example: '507f1f77bcf86cd799439011',
    }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique vendor code',
        example: 'VND-001',
    }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "vendor_code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendor name',
        example: 'Tech Solutions Ltd',
    }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Legal name of the vendor',
        example: 'Tech Solutions Limited',
    }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "legal_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Tax identification number',
        example: 'TAX123456789',
    }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "tax_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendor address',
        example: '123 Business St, Tech City, TC 12345',
    }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of contact persons',
        example: ['John Doe', 'Jane Smith'],
        type: [String],
    }),
    __metadata("design:type", Array)
], VendorResponseDto.prototype, "contact_persons", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Default lead time in days',
        example: 14,
    }),
    __metadata("design:type", Number)
], VendorResponseDto.prototype, "default_lead_time_days", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Payment terms',
        example: 'Net 30 days',
    }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "payment_terms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Supported tax slabs',
        example: ['GST-18%', 'GST-12%'],
        type: [String],
    }),
    __metadata("design:type", Array)
], VendorResponseDto.prototype, "supported_tax_slabs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Custom fields for additional vendor information',
        example: { industry: 'Technology', rating: 'A+' },
    }),
    __metadata("design:type", Object)
], VendorResponseDto.prototype, "custom_fields", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the vendor was created',
        example: '2025-09-19T10:00:00.000Z',
    }),
    __metadata("design:type", Date)
], VendorResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the vendor was last updated',
        example: '2025-09-19T10:00:00.000Z',
    }),
    __metadata("design:type", Date)
], VendorResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=vendor-response.dto.js.map