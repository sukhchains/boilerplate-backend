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
exports.FieldConfigurationSchema = exports.FieldConfiguration = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let FieldConfiguration = class FieldConfiguration {
    field_id;
    label;
    type;
    values;
    required;
};
exports.FieldConfiguration = FieldConfiguration;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], FieldConfiguration.prototype, "field_id", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], FieldConfiguration.prototype, "label", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], FieldConfiguration.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)([String]),
    __metadata("design:type", Array)
], FieldConfiguration.prototype, "values", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Boolean)
], FieldConfiguration.prototype, "required", void 0);
exports.FieldConfiguration = FieldConfiguration = __decorate([
    (0, mongoose_1.Schema)()
], FieldConfiguration);
exports.FieldConfigurationSchema = mongoose_1.SchemaFactory.createForClass(FieldConfiguration);
//# sourceMappingURL=field-configuration.schema.js.map