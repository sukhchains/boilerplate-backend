import { Document } from 'mongoose';
import { BaseSchema } from '@common/schemas/base.schema';
export type SalesOrderDocument = SalesOrder & Document;
export declare class SalesOrder extends BaseSchema {
    so_number: string;
    customer_id: string;
    items: Record<string, any>[];
    status: 'draft' | 'shipped' | 'invoiced';
    custom_fields: Record<string, any>;
}
export declare const SalesOrderSchema: any;
