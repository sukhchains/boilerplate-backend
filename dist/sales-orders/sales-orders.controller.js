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
exports.SalesOrdersController = void 0;
const common_1 = require("@nestjs/common");
const sales_orders_service_1 = require("./sales-orders.service");
const create_sales_order_dto_1 = require("./dto/create-sales-order.dto");
const update_sales_order_dto_1 = require("./dto/update-sales-order.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const guards_1 = require("../common/guards");
const decorators_1 = require("../common/decorators");
const enums_1 = require("../common/enums");
const swagger_1 = require("@nestjs/swagger");
const query_dto_1 = require("../common/dto/query.dto");
let SalesOrdersController = class SalesOrdersController {
    salesOrdersService;
    constructor(salesOrdersService) {
        this.salesOrdersService = salesOrdersService;
    }
    create(createSalesOrderDto, req) {
        const userId = req.user.userId;
        return this.salesOrdersService.create(createSalesOrderDto, userId);
    }
    findAll(query) {
        const { page, limit, sort, ...filter } = query;
        return this.salesOrdersService.findAll({ page, limit, sort, filter });
    }
    findOne(id) {
        return this.salesOrdersService.findOne(id);
    }
    update(id, updateSalesOrderDto, req) {
        const userId = req.user.userId;
        return this.salesOrdersService.update(id, updateSalesOrderDto, userId);
    }
    remove(id, req) {
        const userId = req.user.userId;
        return this.salesOrdersService.remove(id, userId);
    }
    ship(id, req) {
        const userId = req.user.userId;
        return this.salesOrdersService.ship(id, userId);
    }
    invoice(id, req) {
        const userId = req.user.userId;
        return this.salesOrdersService.invoice(id, userId);
    }
};
exports.SalesOrdersController = SalesOrdersController;
__decorate([
    (0, common_1.Post)(),
    (0, decorators_1.Scopes)(enums_1.Scope.SALES_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_sales_order_dto_1.CreateSalesOrderDto, Object]),
    __metadata("design:returntype", void 0)
], SalesOrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, decorators_1.Scopes)(enums_1.Scope.SALES_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER, enums_1.Role.USER),
    (0, swagger_1.ApiQuery)({ name: 'query', type: query_dto_1.QueryDto }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SalesOrdersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.SALES_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER, enums_1.Role.USER),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SalesOrdersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.SALES_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_sales_order_dto_1.UpdateSalesOrderDto, Object]),
    __metadata("design:returntype", void 0)
], SalesOrdersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.SALES_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SalesOrdersController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/ship'),
    (0, decorators_1.Scopes)(enums_1.Scope.SALES_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SalesOrdersController.prototype, "ship", null);
__decorate([
    (0, common_1.Post)(':id/invoice'),
    (0, decorators_1.Scopes)(enums_1.Scope.SALES_ORDERS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], SalesOrdersController.prototype, "invoice", null);
exports.SalesOrdersController = SalesOrdersController = __decorate([
    (0, swagger_1.ApiTags)('sales-orders'),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.Controller)('sales-orders'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, guards_1.RolesGuard, guards_1.ScopesGuard),
    __metadata("design:paramtypes", [sales_orders_service_1.SalesOrdersService])
], SalesOrdersController);
//# sourceMappingURL=sales-orders.controller.js.map