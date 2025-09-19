import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Model } from 'mongoose';
import { RoleDocument } from '@auth/schemas/role.schema';
export declare class ScopesGuard implements CanActivate {
    private reflector;
    private roleModel?;
    constructor(reflector: Reflector, roleModel?: Model<RoleDocument>);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
