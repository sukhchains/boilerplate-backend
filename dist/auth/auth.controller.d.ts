import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { LoginDto } from './dto/login.dto';
import type { RequestWithUser } from '@common/interfaces/request-with-user.interface';
import { QueryDto } from '@common/dto/query.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
        access_token: any;
        roles: any;
        scopes: string[];
    }>;
    logout(): {
        message: string;
    };
    createUser(createUserDto: CreateUserDto, req: RequestWithUser): Promise<any>;
    findAllUsers(query: Omit<QueryDto, 'filter'>): Promise<any>;
    findOneUser(id: string): Promise<any>;
    updateUser(id: string, updateUserDto: UpdateUserDto, req: RequestWithUser): Promise<any>;
    removeUser(id: string, req: RequestWithUser): Promise<{
        id: string;
    }>;
    createRole(createRoleDto: CreateRoleDto, req: RequestWithUser): Promise<any>;
    findAllRoles(): Promise<any>;
    findOneRole(id: string): Promise<any>;
    updateRole(id: string, updateRoleDto: UpdateRoleDto, req: RequestWithUser): Promise<any>;
    removeRole(id: string, req: RequestWithUser): Promise<{
        id: string;
    }>;
}
