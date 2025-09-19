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
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScopesGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const scopes_decorator_1 = require("../decorators/scopes.decorator");
const role_schema_1 = require("../../auth/schemas/role.schema");
let ScopesGuard = class ScopesGuard {
    reflector;
    roleModel;
    constructor(reflector, roleModel) {
        this.reflector = reflector;
        this.roleModel = roleModel;
    }
    async canActivate(context) {
        const requiredScopes = this.reflector.getAllAndOverride(scopes_decorator_1.SCOPES_KEY, [context.getHandler(), context.getClass()]);
        if (!requiredScopes) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        if (!user) {
            return false;
        }
        if (user.scopes) {
            return requiredScopes.some((scope) => user.scopes.includes(scope));
        }
        if (!user.roles || !this.roleModel) {
            return false;
        }
        try {
            const userRoles = await this.roleModel
                .find({ name: { $in: user.roles } })
                .exec();
            const userScopes = userRoles.flatMap((role) => role.scopes);
            return requiredScopes.some((scope) => userScopes.includes(scope));
        }
        catch (error) {
            console.error('Error checking scopes:', error);
            return false;
        }
    }
};
exports.ScopesGuard = ScopesGuard;
exports.ScopesGuard = ScopesGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Optional)()),
    __param(1, (0, mongoose_1.InjectModel)(role_schema_1.Role.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof core_1.Reflector !== "undefined" && core_1.Reflector) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object])
], ScopesGuard);
//# sourceMappingURL=scopes.guard.js.map