import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { Model } from 'mongoose';
import { getModelToken } from '@nestjs/mongoose';
import { User, UserDocument } from '../auth/schemas/user.schema';
import { Role, RoleDocument } from '../auth/schemas/role.schema';
import { Role as RoleEnum, Scope } from '../common/enums';
import * as bcrypt from 'bcrypt';

interface AdminUserConfig {
  username: string;
  password: string;
  roles: string[];
}

interface RoleConfig {
  name: string;
  scopes: string[];
}

class DatabaseSeeder {
  private userModel: Model<UserDocument>;
  private roleModel: Model<RoleDocument>;

  // Default roles configuration
  private readonly defaultRoles: RoleConfig[] = [
    {
      name: RoleEnum.ADMIN,
      scopes: [
        // All module permissions for admin
        Scope.TENANTS,
        Scope.VENDORS,
        Scope.INVOICES,
        Scope.PURCHASE_ORDERS,
        Scope.SALES_ORDERS,
        Scope.USER_MANAGEMENT,
        Scope.SYSTEM_ADMIN,
      ],
    },
    {
      name: RoleEnum.MANAGER,
      scopes: [
        // Business modules access for managers
        Scope.TENANTS,
        Scope.VENDORS,
        Scope.INVOICES,
        Scope.PURCHASE_ORDERS,
        Scope.SALES_ORDERS,
      ],
    },
    {
      name: RoleEnum.USER,
      scopes: [
        // Limited module access for regular users
        Scope.VENDORS,
        Scope.INVOICES,
        Scope.PURCHASE_ORDERS,
        Scope.SALES_ORDERS,
      ],
    },
    {
      name: RoleEnum.VIEWER,
      scopes: [
        // Read-only access to basic modules
        Scope.VENDORS,
        Scope.INVOICES,
        Scope.PURCHASE_ORDERS,
        Scope.SALES_ORDERS,
      ],
    },
  ];

  // Default admin users configuration
  private readonly defaultAdminUsers: AdminUserConfig[] = [
    {
      username: 'admin@company.com',
      password: 'Admin123!',
      roles: [RoleEnum.ADMIN],
    },
    {
      username: 'manager@company.com',
      password: 'Manager123!',
      roles: [RoleEnum.MANAGER],
    },
  ];

  constructor(userModel: Model<UserDocument>, roleModel: Model<RoleDocument>) {
    this.userModel = userModel;
    this.roleModel = roleModel;
  }

  async seedRoles(): Promise<void> {
    console.log('🔄 Seeding roles...');

    for (const roleConfig of this.defaultRoles) {
      const existingRole = await this.roleModel.findOne({
        name: roleConfig.name,
      });

      if (existingRole) {
        console.log(
          `   ⚠️  Role '${roleConfig.name}' already exists, updating scopes...`,
        );
        existingRole.scopes = roleConfig.scopes;
        existingRole.updatedBy = 'system';
        await existingRole.save();
      } else {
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

  async seedAdminUsers(): Promise<void> {
    console.log('🔄 Seeding admin users...');

    for (const userConfig of this.defaultAdminUsers) {
      const existingUser = await this.userModel.findOne({
        username: userConfig.username,
      });

      if (existingUser) {
        console.log(
          `   ⚠️  User '${userConfig.username}' already exists, skipping...`,
        );
        continue;
      }

      console.log(`   ✅ Creating user '${userConfig.username}'...`);

      // Hash the password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(userConfig.password, saltRounds);

      // Create the user
      await this.userModel.create({
        username: userConfig.username,
        password_hash: hashedPassword,
        roles: userConfig.roles,
        createdBy: 'system',
        updatedBy: 'system',
      });

      console.log(
        `   🔐 User '${userConfig.username}' created with hashed password`,
      );
    }

    console.log('✅ Admin users seeded successfully!');
  }

  async createCustomUser(
    username: string,
    password: string,
    roles: string[],
  ): Promise<void> {
    console.log(`🔄 Creating custom user '${username}'...`);

    const existingUser = await this.userModel.findOne({ username });
    if (existingUser) {
      throw new Error(`User '${username}' already exists`);
    }

    // Validate roles exist
    for (const roleName of roles) {
      const role = await this.roleModel.findOne({ name: roleName });
      if (!role) {
        throw new Error(
          `Role '${roleName}' does not exist. Please create roles first.`,
        );
      }
    }

    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create the user
    await this.userModel.create({
      username,
      password_hash: hashedPassword,
      roles,
      createdBy: 'system',
      updatedBy: 'system',
    });

    console.log(`✅ Custom user '${username}' created successfully!`);
  }

  async listUsers(): Promise<void> {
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

  async listRoles(): Promise<void> {
    console.log('📋 Current roles in database:');
    const roles = await this.roleModel.find({}).lean();

    if (roles.length === 0) {
      console.log('   No roles found in database');
      return;
    }

    roles.forEach((role) => {
      console.log(
        `   🎭 ${role.name} - Scopes: ${role.scopes.length} permissions`,
      );
    });
  }
}

async function main() {
  console.log('🚀 Starting database seeding...');

  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });

  try {
    const userModel = app.get<Model<UserDocument>>(getModelToken(User.name));
    const roleModel = app.get<Model<RoleDocument>>(getModelToken(Role.name));

    const seeder = new DatabaseSeeder(userModel, roleModel);

    // Parse command line arguments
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
          console.error(
            '❌ Usage: npm run seed create-user <username> <password> <role1> [role2] [role3]',
          );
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
        console.log(
          '   npm run seed roles          - Create/update default roles',
        );
        console.log(
          '   npm run seed users          - Create default admin users',
        );
        console.log('   npm run seed all            - Create roles and users');
        console.log(
          '   npm run seed create-user <username> <password> <role1> [role2] - Create custom user',
        );
        console.log('   npm run seed list-users     - List all users');
        console.log('   npm run seed list-roles     - List all roles');
        console.log('');
        console.log('📋 Default users that will be created:');
        console.log(
          '   👤 admin@company.com (password: Admin123!) - Role: admin',
        );
        console.log(
          '   👤 manager@company.com (password: Manager123!) - Role: manager',
        );
        console.log('');
        console.log(
          '🔐 Available roles: admin, manager, user, finance, procurement, sales',
        );
        break;
    }
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  } finally {
    await app.close();
    console.log('👋 Database seeding completed!');
  }
}

main().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
