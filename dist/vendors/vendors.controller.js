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
exports.VendorsController = void 0;
const common_1 = require("@nestjs/common");
const vendors_service_1 = require("./vendors.service");
const create_vendor_dto_1 = require("./dto/create-vendor.dto");
const update_vendor_dto_1 = require("./dto/update-vendor.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const guards_1 = require("../common/guards");
const decorators_1 = require("../common/decorators");
const enums_1 = require("../common/enums");
const swagger_1 = require("@nestjs/swagger");
const vendor_response_dto_1 = require("./dto/vendor-response.dto");
const query_dto_1 = require("../common/dto/query.dto");
let VendorsController = class VendorsController {
    vendorsService;
    constructor(vendorsService) {
        this.vendorsService = vendorsService;
    }
    create(createVendorDto, req) {
        const userId = req.user.userId;
        return this.vendorsService.create(createVendorDto, userId);
    }
    findAll(query) {
        const { page, limit, sort, ...filter } = query;
        return this.vendorsService.findAll({ page, limit, sort, filter });
    }
    findOne(id) {
        return this.vendorsService.findOne(id);
    }
    update(id, updateVendorDto, req) {
        const userId = req.user.userId;
        return this.vendorsService.update(id, updateVendorDto, userId);
    }
    remove(id, req) {
        const userId = req.user.userId;
        return this.vendorsService.remove(id, userId);
    }
};
exports.VendorsController = VendorsController;
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Create a new vendor',
        description: 'Creates a new vendor (Admin/Manager only)',
    }),
    (0, swagger_1.ApiBody)({ type: create_vendor_dto_1.CreateVendorDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Vendor created successfully',
        type: vendor_response_dto_1.VendorResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Admin or Manager role required',
    }),
    (0, common_1.Post)(),
    (0, decorators_1.Scopes)(enums_1.Scope.VENDORS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_vendor_dto_1.CreateVendorDto, Object]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Get all vendors',
        description: 'Retrieves all vendors',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of vendors retrieved successfully',
        type: [vendor_response_dto_1.VendorResponseDto],
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Insufficient permissions',
    }),
    (0, swagger_1.ApiQuery)({ name: 'query', type: query_dto_1.QueryDto }),
    (0, common_1.Get)(),
    (0, decorators_1.Scopes)(enums_1.Scope.VENDORS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER, enums_1.Role.VIEWER),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Get vendor by ID',
        description: 'Retrieves a specific vendor by ID',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Vendor ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Vendor retrieved successfully',
        type: vendor_response_dto_1.VendorResponseDto,
    }),
    (0, swagger_1.ApiResponse)({ status: 401, description: 'Unauthorized' }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        description: 'Forbidden - Insufficient permissions',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Vendor not found' }),
    (0, common_1.Get)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.VENDORS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER, enums_1.Role.USER, enums_1.Role.VIEWER),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.VENDORS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN, enums_1.Role.MANAGER),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_vendor_dto_1.UpdateVendorDto, Object]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, decorators_1.Scopes)(enums_1.Scope.VENDORS),
    (0, decorators_1.Roles)(enums_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], VendorsController.prototype, "remove", null);
exports.VendorsController = VendorsController = __decorate([
    (0, swagger_1.ApiTags)('vendors'),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.Controller)('vendors'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, guards_1.RolesGuard, guards_1.ScopesGuard),
    __metadata("design:paramtypes", [vendors_service_1.VendorsService])
], VendorsController);
//# sourceMappingURL=vendors.controller.js.map