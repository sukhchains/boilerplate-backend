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
exports.SalesOrdersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sales_order_schema_1 = require("./schemas/sales-order.schema");
const tenants_service_1 = require("../tenants/tenants.service");
const audit_service_1 = require("../audit/audit.service");
const query_builder_service_1 = require("../common/services/query-builder.service");
let SalesOrdersService = class SalesOrdersService {
    salesOrderModel;
    tenantsService;
    auditService;
    queryBuilder;
    constructor(salesOrderModel, tenantsService, auditService, queryBuilder) {
        this.salesOrderModel = salesOrderModel;
        this.tenantsService = tenantsService;
        this.auditService = auditService;
        this.queryBuilder = queryBuilder;
    }
    async create(createSalesOrderDto, userId) {
        const tenantId = 'freshmart';
        const fieldConfigs = await this.tenantsService.getFieldConfiguration(tenantId, 'sales_order');
        for (const fieldConfig of fieldConfigs) {
            if (fieldConfig.required &&
                !createSalesOrderDto.custom_fields[fieldConfig.field_id]) {
                throw new common_1.BadRequestException(`${fieldConfig.label} is required.`);
            }
        }
        const newSalesOrder = new this.salesOrderModel({
            ...createSalesOrderDto,
            status: 'draft',
            createdBy: userId,
            updatedBy: userId,
        });
        const savedSalesOrder = await newSalesOrder.save();
        void this.auditService.log({
            userId,
            action: 'create',
            entity: 'sales_order',
            entityId: savedSalesOrder.id,
            newValue: savedSalesOrder.toObject(),
            tenantId,
        });
        return savedSalesOrder;
    }
    async findAll(query) {
        return this.queryBuilder.buildQuery(this.salesOrderModel, query).exec();
    }
    async findOne(id) {
        return this.salesOrderModel.findById(id).exec();
    }
    async update(id, updateSalesOrderDto, userId) {
        const oldSalesOrder = await this.salesOrderModel.findById(id).exec();
        const updatedSalesOrder = await this.salesOrderModel
            .findByIdAndUpdate(id, { ...updateSalesOrderDto, updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'update',
            entity: 'sales_order',
            entityId: id,
            oldValue: oldSalesOrder?.toObject(),
            newValue: updatedSalesOrder?.toObject(),
            tenantId: 'freshmart',
        });
        return updatedSalesOrder;
    }
    async remove(id, userId) {
        const removedSalesOrder = await this.salesOrderModel
            .findByIdAndDelete(id)
            .exec();
        void this.auditService.log({
            userId,
            action: 'delete',
            entity: 'sales_order',
            entityId: id,
            oldValue: removedSalesOrder?.toObject(),
            tenantId: 'freshmart',
        });
        return { id };
    }
    async ship(id, userId) {
        const oldSalesOrder = await this.salesOrderModel.findById(id).exec();
        const updatedSalesOrder = await this.salesOrderModel
            .findByIdAndUpdate(id, { status: 'shipped', updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'ship',
            entity: 'sales_order',
            entityId: id,
            oldValue: oldSalesOrder?.toObject(),
            newValue: updatedSalesOrder?.toObject(),
            tenantId: 'freshmart',
        });
        return updatedSalesOrder;
    }
    async invoice(id, userId) {
        const oldSalesOrder = await this.salesOrderModel.findById(id).exec();
        const updatedSalesOrder = await this.salesOrderModel
            .findByIdAndUpdate(id, { status: 'invoiced', updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'invoice',
            entity: 'sales_order',
            entityId: id,
            oldValue: oldSalesOrder?.toObject(),
            newValue: updatedSalesOrder?.toObject(),
            tenantId: 'freshmart',
        });
        return updatedSalesOrder;
    }
};
exports.SalesOrdersService = SalesOrdersService;
exports.SalesOrdersService = SalesOrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(sales_order_schema_1.SalesOrder.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, tenants_service_1.TenantsService,
        audit_service_1.AuditService,
        query_builder_service_1.QueryBuilderService])
], SalesOrdersService);
//# sourceMappingURL=sales-orders.service.js.map