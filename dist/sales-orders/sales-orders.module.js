"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesOrdersModule = void 0;
const common_1 = require("@nestjs/common");
const sales_orders_controller_1 = require("./sales-orders.controller");
const sales_orders_service_1 = require("./sales-orders.service");
const tenants_module_1 = require("../tenants/tenants.module");
const mongoose_1 = require("@nestjs/mongoose");
const sales_order_schema_1 = require("./schemas/sales-order.schema");
const auth_module_1 = require("../auth/auth.module");
const common_module_1 = require("../common/common.module");
let SalesOrdersModule = class SalesOrdersModule {
};
exports.SalesOrdersModule = SalesOrdersModule;
exports.SalesOrdersModule = SalesOrdersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            tenants_module_1.TenantsModule,
            auth_module_1.AuthModule,
            common_module_1.CommonModule,
            mongoose_1.MongooseModule.forFeature([
                { name: sales_order_schema_1.SalesOrder.name, schema: sales_order_schema_1.SalesOrderSchema },
            ]),
        ],
        controllers: [sales_orders_controller_1.SalesOrdersController],
        providers: [sales_orders_service_1.SalesOrdersService],
    })
], SalesOrdersModule);
//# sourceMappingURL=sales-orders.module.js.map