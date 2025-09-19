"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const user_schema_1 = require("./schemas/user.schema");
const role_schema_1 = require("./schemas/role.schema");
const audit_service_1 = require("../audit/audit.service");
const bcrypt = __importStar(require("bcrypt"));
const query_builder_service_1 = require("../common/services/query-builder.service");
let AuthService = class AuthService {
    userModel;
    roleModel;
    auditService;
    jwtService;
    queryBuilder;
    constructor(userModel, roleModel, auditService, jwtService, queryBuilder) {
        this.userModel = userModel;
        this.roleModel = roleModel;
        this.auditService = auditService;
        this.jwtService = jwtService;
        this.queryBuilder = queryBuilder;
    }
    async login(loginDto) {
        const user = await this.userModel
            .findOne({
            username: loginDto.username,
        })
            .exec();
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(loginDto.password, user.password_hash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const userRoles = await this.roleModel
            .find({ name: { $in: user.roles } })
            .exec();
        const scopes = userRoles.flatMap((role) => role.scopes);
        const payload = {
            username: user.username,
            sub: user.id,
            roles: userRoles.map((r) => r.name),
            scopes: scopes,
        };
        return {
            access_token: this.jwtService.sign(payload),
            roles: userRoles.map((role) => role.name),
            scopes,
        };
    }
    logout() {
        return { message: 'Logged out successfully' };
    }
    async createUser(createUserDto, authUserId) {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(createUserDto.password, saltRounds);
        const newUser = new this.userModel({
            username: createUserDto.username,
            password_hash: hashedPassword,
            roles: createUserDto.roles,
            createdBy: authUserId,
            updatedBy: authUserId,
        });
        const savedUser = await newUser.save();
        void this.auditService.log({
            userId: authUserId,
            action: 'create',
            entity: 'user',
            entityId: savedUser.id,
            newValue: savedUser.toObject(),
            tenantId: 'system',
        });
        return savedUser;
    }
    async findAllUsers(query) {
        return this.queryBuilder.buildQuery(this.userModel, query).exec();
    }
    async findOneUser(id) {
        return this.userModel.findById(id).exec();
    }
    async updateUser(id, updateUserDto, authUserId) {
        const oldUser = await this.userModel.findById(id).exec();
        const updatedUser = await this.userModel
            .findByIdAndUpdate(id, { ...updateUserDto, updatedBy: authUserId }, { new: true })
            .exec();
        void this.auditService.log({
            userId: authUserId,
            action: 'update',
            entity: 'user',
            entityId: id,
            oldValue: oldUser?.toObject(),
            newValue: updatedUser?.toObject(),
            tenantId: 'system',
        });
        return updatedUser;
    }
    async removeUser(id, authUserId) {
        const removedUser = await this.userModel.findByIdAndDelete(id).exec();
        void this.auditService.log({
            userId: authUserId,
            action: 'delete',
            entity: 'user',
            entityId: id,
            oldValue: removedUser?.toObject(),
            tenantId: 'system',
        });
        return { id };
    }
    async createRole(createRoleDto, authUserId) {
        const newRole = new this.roleModel({
            ...createRoleDto,
            createdBy: authUserId,
            updatedBy: authUserId,
        });
        const savedRole = await newRole.save();
        void this.auditService.log({
            userId: authUserId,
            action: 'create',
            entity: 'role',
            entityId: savedRole.id,
            newValue: savedRole.toObject(),
            tenantId: 'system',
        });
        return savedRole;
    }
    async findAllRoles() {
        return this.roleModel.find().exec();
    }
    async findOneRole(id) {
        return this.roleModel.findById(id).exec();
    }
    async updateRole(id, updateRoleDto, authUserId) {
        const oldRole = await this.roleModel.findById(id).exec();
        const updatedRole = await this.roleModel
            .findByIdAndUpdate(id, { ...updateRoleDto, updatedBy: authUserId }, { new: true })
            .exec();
        void this.auditService.log({
            userId: authUserId,
            action: 'update',
            entity: 'role',
            entityId: id,
            oldValue: oldRole?.toObject(),
            newValue: updatedRole?.toObject(),
            tenantId: 'system',
        });
        return updatedRole;
    }
    async removeRole(id, authUserId) {
        const removedRole = await this.roleModel.findByIdAndDelete(id).exec();
        void this.auditService.log({
            userId: authUserId,
            action: 'delete',
            entity: 'role',
            entityId: id,
            oldValue: removedRole?.toObject(),
            tenantId: 'system',
        });
        return { id };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(1, (0, mongoose_1.InjectModel)(role_schema_1.Role.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object, audit_service_1.AuditService, typeof (_c = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _c : Object, query_builder_service_1.QueryBuilderService])
], AuthService);
//# sourceMappingURL=auth.service.js.map