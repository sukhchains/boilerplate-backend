import { Document } from 'mongoose';
import { BaseSchema } from '@common/schemas/base.schema';
export type PurchaseOrderDocument = PurchaseOrder & Document;
export declare class PurchaseOrder extends BaseSchema {
    po_number: string;
    vendor_id: string;
    items: Record<string, any>[];
    status: 'draft' | 'approved' | 'fulfilled';
    custom_fields: Record<string, any>;
}
export declare const PurchaseOrderSchema: any;
