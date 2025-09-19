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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const vendor_schema_1 = require("./schemas/vendor.schema");
const tenants_service_1 = require("../tenants/tenants.service");
const audit_service_1 = require("../audit/audit.service");
const query_builder_service_1 = require("../common/services/query-builder.service");
let VendorsService = class VendorsService {
    vendorModel;
    tenantsService;
    auditService;
    queryBuilder;
    constructor(vendorModel, tenantsService, auditService, queryBuilder) {
        this.vendorModel = vendorModel;
        this.tenantsService = tenantsService;
        this.auditService = auditService;
        this.queryBuilder = queryBuilder;
    }
    async create(createVendorDto, userId) {
        const tenantId = 'pharma_inc';
        const fieldConfigs = await this.tenantsService.getFieldConfiguration(tenantId, 'vendor');
        for (const fieldConfig of fieldConfigs) {
            if (fieldConfig.required &&
                !createVendorDto.custom_fields[fieldConfig.field_id]) {
                throw new common_1.BadRequestException(`${fieldConfig.label} is required.`);
            }
        }
        const newVendor = new this.vendorModel({
            ...createVendorDto,
            createdBy: userId,
            updatedBy: userId,
        });
        const savedVendor = await newVendor.save();
        void this.auditService.log({
            userId,
            action: 'create',
            entity: 'vendor',
            entityId: savedVendor.id,
            newValue: savedVendor.toObject(),
            tenantId,
        });
        return savedVendor;
    }
    async findAll(query) {
        return this.queryBuilder.buildQuery(this.vendorModel, query).exec();
    }
    async findOne(id) {
        return this.vendorModel.findById(id).exec();
    }
    async update(id, updateVendorDto, userId) {
        const oldVendor = await this.vendorModel.findById(id).exec();
        const updatedVendor = await this.vendorModel
            .findByIdAndUpdate(id, { ...updateVendorDto, updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'update',
            entity: 'vendor',
            entityId: id,
            oldValue: oldVendor?.toObject(),
            newValue: updatedVendor?.toObject(),
            tenantId: 'pharma_inc',
        });
        return updatedVendor;
    }
    async remove(id, userId) {
        const removedVendor = await this.vendorModel.findByIdAndDelete(id).exec();
        void this.auditService.log({
            userId,
            action: 'delete',
            entity: 'vendor',
            entityId: id,
            oldValue: removedVendor?.toObject(),
            tenantId: 'pharma_inc',
        });
        return { id };
    }
};
exports.VendorsService = VendorsService;
exports.VendorsService = VendorsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(vendor_schema_1.Vendor.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, tenants_service_1.TenantsService,
        audit_service_1.AuditService,
        query_builder_service_1.QueryBuilderService])
], VendorsService);
//# sourceMappingURL=vendors.service.js.map