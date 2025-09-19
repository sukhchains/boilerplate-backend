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
exports.PurchaseOrdersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const purchase_order_schema_1 = require("./schemas/purchase-order.schema");
const tenants_service_1 = require("../tenants/tenants.service");
const audit_service_1 = require("../audit/audit.service");
const query_builder_service_1 = require("../common/services/query-builder.service");
let PurchaseOrdersService = class PurchaseOrdersService {
    purchaseOrderModel;
    tenantsService;
    auditService;
    queryBuilder;
    constructor(purchaseOrderModel, tenantsService, auditService, queryBuilder) {
        this.purchaseOrderModel = purchaseOrderModel;
        this.tenantsService = tenantsService;
        this.auditService = auditService;
        this.queryBuilder = queryBuilder;
    }
    async create(createPurchaseOrderDto, userId) {
        const tenantId = 'furniture_world';
        const fieldConfigs = await this.tenantsService.getFieldConfiguration(tenantId, 'purchase_order');
        for (const fieldConfig of fieldConfigs) {
            if (fieldConfig.required &&
                !createPurchaseOrderDto.custom_fields[fieldConfig.field_id]) {
                throw new common_1.BadRequestException(`${fieldConfig.label} is required.`);
            }
        }
        const newPurchaseOrder = new this.purchaseOrderModel({
            ...createPurchaseOrderDto,
            status: 'draft',
            createdBy: userId,
            updatedBy: userId,
        });
        const savedPurchaseOrder = await newPurchaseOrder.save();
        void this.auditService.log({
            userId,
            action: 'create',
            entity: 'purchase_order',
            entityId: savedPurchaseOrder.id,
            newValue: savedPurchaseOrder.toObject(),
            tenantId,
        });
        return savedPurchaseOrder;
    }
    async findAll(query) {
        return this.queryBuilder.buildQuery(this.purchaseOrderModel, query).exec();
    }
    async findOne(id) {
        return this.purchaseOrderModel.findById(id).exec();
    }
    async update(id, updatePurchaseOrderDto, userId) {
        const oldPurchaseOrder = await this.purchaseOrderModel.findById(id).exec();
        const updatedPurchaseOrder = await this.purchaseOrderModel
            .findByIdAndUpdate(id, { ...updatePurchaseOrderDto, updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'update',
            entity: 'purchase_order',
            entityId: id,
            oldValue: oldPurchaseOrder?.toObject(),
            newValue: updatedPurchaseOrder?.toObject(),
            tenantId: 'furniture_world',
        });
        return updatedPurchaseOrder;
    }
    async remove(id, userId) {
        const removedPurchaseOrder = await this.purchaseOrderModel
            .findByIdAndDelete(id)
            .exec();
        void this.auditService.log({
            userId,
            action: 'delete',
            entity: 'purchase_order',
            entityId: id,
            oldValue: removedPurchaseOrder?.toObject(),
            tenantId: 'furniture_world',
        });
        return { id };
    }
    async approve(id, userId) {
        const oldPurchaseOrder = await this.purchaseOrderModel.findById(id).exec();
        const updatedPurchaseOrder = await this.purchaseOrderModel
            .findByIdAndUpdate(id, { status: 'approved', updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'approve',
            entity: 'purchase_order',
            entityId: id,
            oldValue: oldPurchaseOrder?.toObject(),
            newValue: updatedPurchaseOrder?.toObject(),
            tenantId: 'furniture_world',
        });
        return updatedPurchaseOrder;
    }
};
exports.PurchaseOrdersService = PurchaseOrdersService;
exports.PurchaseOrdersService = PurchaseOrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(purchase_order_schema_1.PurchaseOrder.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, tenants_service_1.TenantsService,
        audit_service_1.AuditService,
        query_builder_service_1.QueryBuilderService])
], PurchaseOrdersService);
//# sourceMappingURL=purchase-orders.service.js.map