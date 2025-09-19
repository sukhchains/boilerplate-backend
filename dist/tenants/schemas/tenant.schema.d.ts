import { Document } from 'mongoose';
import { BaseSchema } from '@common/schemas/base.schema';
import { FieldConfiguration } from './field-configuration.schema';
export type TenantDocument = Tenant & Document;
export declare class Tenant extends BaseSchema {
    name: string;
    fieldConfigurations: Map<string, FieldConfiguration[]>;
}
export declare const TenantSchema: any;
