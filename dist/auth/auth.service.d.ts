import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { LoginDto } from './dto/login.dto';
import { UserDocument } from './schemas/user.schema';
import { RoleDocument } from './schemas/role.schema';
import { AuditService } from '@audit/audit.service';
import { QueryDto } from '@common/dto/query.dto';
import { QueryBuilderService } from '@common/services/query-builder.service';
export declare class AuthService {
    private userModel;
    private roleModel;
    private readonly auditService;
    private readonly jwtService;
    private readonly queryBuilder;
    constructor(userModel: Model<UserDocument>, roleModel: Model<RoleDocument>, auditService: AuditService, jwtService: JwtService, queryBuilder: QueryBuilderService<UserDocument>);
    login(loginDto: LoginDto): Promise<{
        access_token: any;
        roles: any;
        scopes: string[];
    }>;
    logout(): {
        message: string;
    };
    createUser(createUserDto: CreateUserDto, authUserId: string): Promise<any>;
    findAllUsers(query: QueryDto): Promise<any>;
    findOneUser(id: string): Promise<any>;
    updateUser(id: string, updateUserDto: UpdateUserDto, authUserId: string): Promise<any>;
    removeUser(id: string, authUserId: string): Promise<{
        id: string;
    }>;
    createRole(createRoleDto: CreateRoleDto, authUserId: string): Promise<any>;
    findAllRoles(): Promise<any>;
    findOneRole(id: string): Promise<any>;
    updateRole(id: string, updateRoleDto: UpdateRoleDto, authUserId: string): Promise<any>;
    removeRole(id: string, authUserId: string): Promise<{
        id: string;
    }>;
}
