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
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("../app.module");
const mongoose_1 = require("@nestjs/mongoose");
const user_schema_1 = require("../auth/schemas/user.schema");
const role_schema_1 = require("../auth/schemas/role.schema");
const enums_1 = require("../common/enums");
const bcrypt = __importStar(require("bcrypt"));
class DatabaseSeeder {
    userModel;
    roleModel;
    defaultRoles = [
        {
            name: enums_1.Role.ADMIN,
            scopes: [
                enums_1.Scope.TENANTS,
                enums_1.Scope.VENDORS,
                enums_1.Scope.INVOICES,
                enums_1.Scope.PURCHASE_ORDERS,
                enums_1.Scope.SALES_ORDERS,
                enums_1.Scope.USER_MANAGEMENT,
                enums_1.Scope.SYSTEM_ADMIN,
            ],
        },
        {
            name: enums_1.Role.MANAGER,
            scopes: [
                enums_1.Scope.TENANTS,
                enums_1.Scope.VENDORS,
                enums_1.Scope.INVOICES,
                enums_1.Scope.PURCHASE_ORDERS,
                enums_1.Scope.SALES_ORDERS,
            ],
        },
        {
            name: enums_1.Role.USER,
            scopes: [
                enums_1.Scope.VENDORS,
                enums_1.Scope.INVOICES,
                enums_1.Scope.PURCHASE_ORDERS,
                enums_1.Scope.SALES_ORDERS,
            ],
        },
        {
            name: enums_1.Role.VIEWER,
            scopes: [
                enums_1.Scope.VENDORS,
                enums_1.Scope.INVOICES,
                enums_1.Scope.PURCHASE_ORDERS,
                enums_1.Scope.SALES_ORDERS,
            ],
        },
    ];
    defaultAdminUsers = [
        {
            username: 'admin@company.com',
            password: 'Admin123!',
            roles: [enums_1.Role.ADMIN],
        },
        {
            username: 'manager@company.com',
            password: 'Manager123!',
            roles: [enums_1.Role.MANAGER],
        },
    ];
    constructor(userModel, roleModel) {
        this.userModel = userModel;
        this.roleModel = roleModel;
    }
    async seedRoles() {
        console.log('🔄 Seeding roles...');
        for (const roleConfig of this.defaultRoles) {
            const existingRole = await this.roleModel.findOne({
                name: roleConfig.name,
            });
            if (existingRole) {
                console.log(`   ⚠️  Role '${roleConfig.name}' already exists, updating scopes...`);
                existingRole.scopes = roleConfig.scopes;
                existingRole.updatedBy = 'system';
                await existingRole.save();
            }
            else {
                console.log(`   ✅ Creating role '${roleConfig.name}'...`);
                await this.roleModel.create({
                    name: roleConfig.name,
                    scopes: roleConfig.scopes,
                    createdBy: 'system',
                    updatedBy: 'system',
                });
            }
        }
        console.log('✅ Roles seeded successfully!');
    }
    async seedAdminUsers() {
        console.log('🔄 Seeding admin users...');
        for (const userConfig of this.defaultAdminUsers) {
            const existingUser = await this.userModel.findOne({
                username: userConfig.username,
            });
            if (existingUser) {
                console.log(`   ⚠️  User '${userConfig.username}' already exists, skipping...`);
                continue;
            }
            console.log(`   ✅ Creating user '${userConfig.username}'...`);
            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(userConfig.password, saltRounds);
            await this.userModel.create({
                username: userConfig.username,
                password_hash: hashedPassword,
                roles: userConfig.roles,
                createdBy: 'system',
                updatedBy: 'system',
            });
            console.log(`   🔐 User '${userConfig.username}' created with hashed password`);
        }
        console.log('✅ Admin users seeded successfully!');
    }
    async createCustomUser(username, password, roles) {
        console.log(`🔄 Creating custom user '${username}'...`);
        const existingUser = await this.userModel.findOne({ username });
        if (existingUser) {
            throw new Error(`User '${username}' already exists`);
        }
        for (const roleName of roles) {
            const role = await this.roleModel.findOne({ name: roleName });
            if (!role) {
                throw new Error(`Role '${roleName}' does not exist. Please create roles first.`);
            }
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        await this.userModel.create({
            username,
            password_hash: hashedPassword,
            roles,
            createdBy: 'system',
            updatedBy: 'system',
        });
        console.log(`✅ Custom user '${username}' created successfully!`);
    }
    async listUsers() {
        console.log('📋 Current users in database:');
        const users = await this.userModel.find({}, { password_hash: 0 }).lean();
        if (users.length === 0) {
            console.log('   No users found in database');
            return;
        }
        users.forEach((user) => {
            console.log(`   👤 ${user.username} - Roles: [${user.roles.join(', ')}]`);
        });
    }
    async listRoles() {
        console.log('📋 Current roles in database:');
        const roles = await this.roleModel.find({}).lean();
        if (roles.length === 0) {
            console.log('   No roles found in database');
            return;
        }
        roles.forEach((role) => {
            console.log(`   🎭 ${role.name} - Scopes: ${role.scopes.length} permissions`);
        });
    }
}
async function main() {
    console.log('🚀 Starting database seeding...');
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule, {
        logger: ['error', 'warn'],
    });
    try {
        const userModel = app.get((0, mongoose_1.getModelToken)(user_schema_1.User.name));
        const roleModel = app.get((0, mongoose_1.getModelToken)(role_schema_1.Role.name));
        const seeder = new DatabaseSeeder(userModel, roleModel);
        const args = process.argv.slice(2);
        const command = args[0];
        switch (command) {
            case 'roles':
                await seeder.seedRoles();
                break;
            case 'users':
                await seeder.seedAdminUsers();
                break;
            case 'all':
                await seeder.seedRoles();
                await seeder.seedAdminUsers();
                break;
            case 'create-user':
                const [, username, password, ...roles] = args;
                if (!username || !password || roles.length === 0) {
                    console.error('❌ Usage: npm run seed create-user <username> <password> <role1> [role2] [role3]');
                    process.exit(1);
                }
                await seeder.createCustomUser(username, password, roles);
                break;
            case 'list-users':
                await seeder.listUsers();
                break;
            case 'list-roles':
                await seeder.listRoles();
                break;
            default:
                console.log('📖 Available commands:');
                console.log('   npm run seed roles          - Create/update default roles');
                console.log('   npm run seed users          - Create default admin users');
                console.log('   npm run seed all            - Create roles and users');
                console.log('   npm run seed create-user <username> <password> <role1> [role2] - Create custom user');
                console.log('   npm run seed list-users     - List all users');
                console.log('   npm run seed list-roles     - List all roles');
                console.log('');
                console.log('📋 Default users that will be created:');
                console.log('   👤 admin@company.com (password: Admin123!) - Role: admin');
                console.log('   👤 manager@company.com (password: Manager123!) - Role: manager');
                console.log('');
                console.log('🔐 Available roles: admin, manager, user, finance, procurement, sales');
                break;
        }
    }
    catch (error) {
        console.error('❌ Seeding failed:', error.message);
        process.exit(1);
    }
    finally {
        await app.close();
        console.log('👋 Database seeding completed!');
    }
}
main().catch((error) => {
    console.error('❌ Fatal error:', error);
    process.exit(1);
});
//# sourceMappingURL=seed-database.js.map