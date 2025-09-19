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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PurchaseOrdersController = void 0;
const common_1 = require("@nestjs/common");
const purchase_orders_service_1 = require("./purchase-orders.service");
const create_purchase_order_dto_1 = require("./dto/create-purchase-order.dto");
const update_purchase_order_dto_1 = require("./dto/update-purchase-order.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const guards_1 = require("../common/guards");
const decorators_1 = require("../common/decorators");
const enums_1 = require("../common/enums");
const swagger_1 = require("@nestjs/swagger");
const query_dto_1 = require("../common/dto/query.dto");
let PurchaseOrdersController = class PurchaseOrdersController {
    purchaseOrdersService;
    constructor(purchaseOrdersService) {
        this.purchaseOrdersService = purchaseOrdersService;
    }
    create(createPurchaseOrderDto, req) {
        const userId = req.user.userId;
        return this.purchaseOrdersService.create(createPurchaseOrderDto, userId);
    }
    findAll(query) {
        const { page, limit, sort, ...filter } = query;
        return this.purchaseOrdersService.findAll({ page, limit, sort, filter });
    }
    findOne(id) {
        return this.purchaseOrdersService.findOne(id);
    }
    update(id, updatePurchaseOrderDto, req) {
        const userId = req.user.userId;
        return this.purchaseOrdersService.update(id, updatePurchaseOrderDto, userId);
    }
    remove(id, req) {
        const userId = req.user.userId;
        return this.purchaseOrdersService.remove(id, userId);
    }
    approve(id, req) {
        const userId = req.user.userId;
        return this.purchaseOrdersService.approve(id, userId);
    }
};
exports.PurchaseOrdersController = PurchaseOrdersController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.Scopes)(enums_1.Scope.PURCHASE_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_purchase_order_dto_1.CreatePurchaseOrderDto, Object]),
    __metadata("design:returntype", void 0)
], PurchaseOrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.Scopes)(enums_1.Scope.PURCHASE_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER, enums_1.Role.USER),
    (0, swagger_1.ApiQuery)({ name: 'query', type: query_dto_1.QueryDto }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PurchaseOrdersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.PURCHASE_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER, enums_1.Role.USER),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PurchaseOrdersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.PURCHASE_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_purchase_order_dto_1.UpdatePurchaseOrderDto, Object]),
    __metadata("design:returntype", void 0)
], PurchaseOrdersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.PURCHASE_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PurchaseOrdersController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/approve'),
    (0, decorators_1.Scopes)(enums_1.Scope.PURCHASE_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PurchaseOrdersController.prototype, "approve", null);
exports.PurchaseOrdersController = PurchaseOrdersController = __decorate([
    (0, swagger_1.ApiTags)('purchase-orders'),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.Controller)('purchase-orders'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, guards_1.RolesGuard, guards_1.ScopesGuard),
    __metadata("design:paramtypes", [purchase_orders_service_1.PurchaseOrdersService])
], PurchaseOrdersController);
//# sourceMappingURL=purchase-orders.controller.js.map