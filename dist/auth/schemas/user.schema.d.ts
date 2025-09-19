import { Document } from 'mongoose';
import { BaseSchema } from '@common/schemas/base.schema';
export type UserDocument = User & Document;
export declare class User extends BaseSchema {
    username: string;
    password_hash: string;
    roles: string[];
}
export declare const UserSchema: any;
