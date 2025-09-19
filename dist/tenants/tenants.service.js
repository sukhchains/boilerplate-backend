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
exports.TenantsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tenant_schema_1 = require("./schemas/tenant.schema");
const audit_service_1 = require("../audit/audit.service");
const query_builder_service_1 = require("../common/services/query-builder.service");
let TenantsService = class TenantsService {
    tenantModel;
    auditService;
    queryBuilder;
    constructor(tenantModel, auditService, queryBuilder) {
        this.tenantModel = tenantModel;
        this.auditService = auditService;
        this.queryBuilder = queryBuilder;
    }
    async create(createTenantDto, userId) {
        const newTenant = new this.tenantModel({
            ...createTenantDto,
            createdBy: userId,
            updatedBy: userId,
        });
        const savedTenant = await newTenant.save();
        void this.auditService.log({
            userId,
            action: 'create',
            entity: 'tenant',
            entityId: savedTenant.id,
            newValue: savedTenant.toObject(),
            tenantId: savedTenant.id,
        });
        return savedTenant;
    }
    async findAll(query) {
        return this.queryBuilder.buildQuery(this.tenantModel, query).exec();
    }
    async findOne(id) {
        return this.tenantModel.findById(id).exec();
    }
    async update(id, updateTenantDto, userId) {
        const oldTenant = await this.tenantModel.findById(id).exec();
        const updatedTenant = await this.tenantModel
            .findByIdAndUpdate(id, { ...updateTenantDto, updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'update',
            entity: 'tenant',
            entityId: id,
            oldValue: oldTenant?.toObject(),
            newValue: updatedTenant?.toObject(),
            tenantId: id,
        });
        return updatedTenant;
    }
    async remove(id, userId) {
        const removedTenant = await this.tenantModel.findByIdAndDelete(id).exec();
        void this.auditService.log({
            userId,
            action: 'delete',
            entity: 'tenant',
            entityId: id,
            oldValue: removedTenant?.toObject(),
            tenantId: id,
        });
        return { id };
    }
    async createFieldConfiguration(tenantId, module, createFieldConfigurationDto, userId) {
        const tenant = await this.tenantModel.findById(tenantId).exec();
        if (!tenant) {
            throw new Error('Tenant not found');
        }
        const oldConfig = tenant.fieldConfigurations.get(module);
        tenant.fieldConfigurations.set(module, createFieldConfigurationDto.fields);
        tenant.updatedBy = userId;
        const savedTenant = await tenant.save();
        void this.auditService.log({
            userId,
            action: 'create_field_configuration',
            entity: 'tenant',
            entityId: tenantId,
            oldValue: oldConfig,
            newValue: createFieldConfigurationDto.fields,
            tenantId,
        });
        return savedTenant;
    }
    async getFieldConfiguration(tenantId, module) {
        const tenant = await this.tenantModel.findById(tenantId).exec();
        return tenant?.fieldConfigurations.get(module) ?? [];
    }
};
exports.TenantsService = TenantsService;
exports.TenantsService = TenantsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tenant_schema_1.Tenant.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, audit_service_1.AuditService,
        query_builder_service_1.QueryBuilderService])
], TenantsService);
//# sourceMappingURL=tenants.service.js.map