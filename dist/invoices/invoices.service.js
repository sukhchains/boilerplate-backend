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
exports.InvoicesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const invoice_schema_1 = require("./schemas/invoice.schema");
const tenants_service_1 = require("../tenants/tenants.service");
const audit_service_1 = require("../audit/audit.service");
const query_builder_service_1 = require("../common/services/query-builder.service");
let InvoicesService = class InvoicesService {
    invoiceModel;
    tenantsService;
    auditService;
    queryBuilder;
    constructor(invoiceModel, tenantsService, auditService, queryBuilder) {
        this.invoiceModel = invoiceModel;
        this.tenantsService = tenantsService;
        this.auditService = auditService;
        this.queryBuilder = queryBuilder;
    }
    async create(createInvoiceDto, userId) {
        const tenantId = 'pharma_inc';
        const fieldConfigs = await this.tenantsService.getFieldConfiguration(tenantId, 'invoice');
        for (const fieldConfig of fieldConfigs) {
            if (fieldConfig.required &&
                !createInvoiceDto.custom_fields[fieldConfig.field_id]) {
                throw new common_1.BadRequestException(`${fieldConfig.label} is required.`);
            }
        }
        const newInvoice = new this.invoiceModel({
            ...createInvoiceDto,
            status: 'draft',
            createdBy: userId,
            updatedBy: userId,
        });
        const savedInvoice = await newInvoice.save();
        void this.auditService.log({
            userId,
            action: 'create',
            entity: 'invoice',
            entityId: savedInvoice.id,
            newValue: savedInvoice.toObject(),
            tenantId,
        });
        return savedInvoice;
    }
    async findAll(query) {
        return this.queryBuilder.buildQuery(this.invoiceModel, query).exec();
    }
    async findOne(id) {
        return this.invoiceModel.findById(id).exec();
    }
    async update(id, updateInvoiceDto, userId) {
        const oldInvoice = await this.invoiceModel.findById(id).exec();
        const updatedInvoice = await this.invoiceModel
            .findByIdAndUpdate(id, { ...updateInvoiceDto, updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'update',
            entity: 'invoice',
            entityId: id,
            oldValue: oldInvoice?.toObject(),
            newValue: updatedInvoice?.toObject(),
            tenantId: 'pharma_inc',
        });
        return updatedInvoice;
    }
    async remove(id, userId) {
        const removedInvoice = await this.invoiceModel.findByIdAndDelete(id).exec();
        void this.auditService.log({
            userId,
            action: 'delete',
            entity: 'invoice',
            entityId: id,
            oldValue: removedInvoice?.toObject(),
            tenantId: 'pharma_inc',
        });
        return { id };
    }
    async pay(id, userId) {
        const oldInvoice = await this.invoiceModel.findById(id).exec();
        const updatedInvoice = await this.invoiceModel
            .findByIdAndUpdate(id, { status: 'paid', updatedBy: userId }, { new: true })
            .exec();
        void this.auditService.log({
            userId,
            action: 'pay',
            entity: 'invoice',
            entityId: id,
            oldValue: oldInvoice?.toObject(),
            newValue: updatedInvoice?.toObject(),
            tenantId: 'pharma_inc',
        });
        return updatedInvoice;
    }
};
exports.InvoicesService = InvoicesService;
exports.InvoicesService = InvoicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(invoice_schema_1.Invoice.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, tenants_service_1.TenantsService,
        audit_service_1.AuditService,
        query_builder_service_1.QueryBuilderService])
], InvoicesService);
//# sourceMappingURL=invoices.service.js.map