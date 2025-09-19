import { Document } from 'mongoose';
import { BaseSchema } from '@common/schemas/base.schema';
export type RoleDocument = Role & Document;
export declare class Role extends BaseSchema {
    name: string;
    scopes: string[];
}
export declare const RoleSchema: any;
