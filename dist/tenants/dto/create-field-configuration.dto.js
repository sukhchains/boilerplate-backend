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
exports.CreateFieldConfigurationDto = exports.FieldConfigurationDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class FieldConfigurationDto {
    field_id;
    label;
    type;
    values;
    required;
}
exports.FieldConfigurationDto = FieldConfigurationDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier for the field',
        example: 'vendor_category',
    }),
    __metadata("design:type", String)
], FieldConfigurationDto.prototype, "field_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display label for the field',
        example: 'Vendor Category',
    }),
    __metadata("design:type", String)
], FieldConfigurationDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of the field',
        example: 'enum',
        enum: ['string', 'enum', 'boolean', 'date'],
    }),
    __metadata("design:type", String)
], FieldConfigurationDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Possible values for enum type fields',
        example: ['Technology', 'Manufacturing', 'Services'],
        required: false,
        type: [String],
    }),
    __metadata("design:type", Array)
], FieldConfigurationDto.prototype, "values", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the field is required',
        example: true,
    }),
    __metadata("design:type", Boolean)
], FieldConfigurationDto.prototype, "required", void 0);
class CreateFieldConfigurationDto {
    fields;
}
exports.CreateFieldConfigurationDto = CreateFieldConfigurationDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of field configurations',
        type: [FieldConfigurationDto],
    }),
    __metadata("design:type", Array)
], CreateFieldConfigurationDto.prototype, "fields", void 0);
//# sourceMappingURL=create-field-configuration.dto.js.map