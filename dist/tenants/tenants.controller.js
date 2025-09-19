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
exports.TenantsController = void 0;
const common_1 = require("@nestjs/common");
const tenants_service_1 = require("./tenants.service");
const create_tenant_dto_1 = require("./dto/create-tenant.dto");
const update_tenant_dto_1 = require("./dto/update-tenant.dto");
const create_field_configuration_dto_1 = require("./dto/create-field-configuration.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const guards_1 = require("../common/guards");
const decorators_1 = require("../common/decorators");
const enums_1 = require("../common/enums");
const swagger_1 = require("@nestjs/swagger");
const tenant_response_dto_1 = require("./dto/tenant-response.dto");
const query_dto_1 = require("../common/dto/query.dto");
let TenantsController = class TenantsController {
    tenantsService;
    constructor(tenantsService) {
        this.tenantsService = tenantsService;
    }
    create(createTenantDto, req) {
        const userId = req.user.userId;
        return this.tenantsService.create(createTenantDto, userId);
    }
    findAll(query) {
        const { page, limit, sort, ...filter } = query;
        return this.tenantsService.findAll({ page, limit, sort, filter });
    }
    findOne(id) {
        return this.tenantsService.findOne(id);
    }
    update(id, updateTenantDto, req) {
        const userId = req.user.userId;
        return this.tenantsService.update(id, updateTenantDto, userId);
    }
    remove(id, req) {
        const userId = req.user.userId;
        return this.tenantsService.remove(id, userId);
    }
    createFieldConfiguration(tenant, module, createFieldConfigurationDto, req) {
        const userId = req.user.userId;
        return this.tenantsService.createFieldConfiguration(tenant, module, createFieldConfigurationDto, userId);
    }
    getFieldConfiguration(tenant, module) {
        return this.tenantsService.getFieldConfiguration(tenant, module);
    }
};
exports.TenantsController = TenantsController;
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Create a new tenant',
        description: 'Creates a new tenant (Admin only)',
    }),
    (0, swagger_1.ApiBody)({ type: create_tenant_dto_1.CreateTenantDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Tenant created successfully',
        type: tenant_response_dto_1.TenantResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Forbidden - Admin role required' }),
    (0, common_1.Post)(),
    (0, decorators_1.Scopes)(enums_1.Scope.TENANTS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_tenant_dto_1.CreateTenantDto, Object]),
    __metadata("design:returntype", void 0)
], TenantsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Get all tenants',
        description: 'Retrieves all tenants (Admin/Manager only)',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of tenants retrieved successfully',
        type: [tenant_response_dto_1.TenantResponseDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Admin or Manager role required',
    }),
    (0, swagger_1.ApiQuery)({ name: 'query', type: query_dto_1.QueryDto }),
    (0, common_1.Get)(),
    (0, decorators_1.Scopes)(enums_1.Scope.TENANTS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TenantsController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Get tenant by ID',
        description: 'Retrieves a specific tenant by ID (Admin/Manager only)',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Tenant ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Tenant retrieved successfully',
        type: tenant_response_dto_1.TenantResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Admin or Manager role required',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Tenant not found' }),
    (0, common_1.Get)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.TENANTS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TenantsController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Update tenant',
        description: 'Updates a tenant (Admin only)',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Tenant ID' }),
    (0, swagger_1.ApiBody)({ type: update_tenant_dto_1.UpdateTenantDto }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Tenant updated successfully' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Forbidden - Admin role required' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Tenant not found' }),
    (0, common_1.Patch)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.TENANTS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_tenant_dto_1.UpdateTenantDto, Object]),
    __metadata("design:returntype", void 0)
], TenantsController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Delete tenant',
        description: 'Deletes a tenant (Admin only)',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Tenant ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Tenant deleted successfully' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({ status: 403, description: 'Forbidden - Admin role required' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Tenant not found' }),
    (0, common_1.Delete)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.TENANTS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TenantsController.prototype, "remove", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Create field configuration',
        description: 'Creates field configuration for a tenant module (Admin/Manager only)',
    }),
    (0, swagger_1.ApiParam)({ name: 'tenant', description: 'Tenant ID' }),
    (0, swagger_1.ApiParam)({ name: 'module', description: 'Module name' }),
    (0, swagger_1.ApiBody)({ type: create_field_configuration_dto_1.CreateFieldConfigurationDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Field configuration created successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Admin or Manager role required',
    }),
    (0, common_1.Post)(':tenant/config/:module/fields'),
    (0, decorators_1.Scopes)(enums_1.Scope.TENANTS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER),
    __param(0, (0, common_1.Param)('tenant')),
    __param(1, (0, common_1.Param)('module')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, create_field_configuration_dto_1.CreateFieldConfigurationDto, Object]),
    __metadata("design:returntype", void 0)
], TenantsController.prototype, "createFieldConfiguration", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Get field configuration',
        description: 'Retrieves field configuration for a tenant module',
    }),
    (0, swagger_1.ApiParam)({ name: 'tenant', description: 'Tenant ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Field configuration retrieved successfully',
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Configuration not found' }),
    (0, common_1.Get)(':tenant/schema'),
    (0, decorators_1.Scopes)(enums_1.Scope.TENANTS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER, enums_1.Role.VIEWER),
    __param(0, (0, common_1.Param)('tenant')),
    __param(1, (0, common_1.Query)('module')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TenantsController.prototype, "getFieldConfiguration", null);
exports.TenantsController = TenantsController = __decorate([
    (0, swagger_1.ApiTags)('tenants'),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.Controller)('tenants'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, guards_1.RolesGuard, guards_1.ScopesGuard),
    __metadata("design:paramtypes", [tenants_service_1.TenantsService])
], TenantsController);
//# sourceMappingURL=tenants.controller.js.map