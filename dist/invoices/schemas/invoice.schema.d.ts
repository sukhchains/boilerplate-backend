import { Document } from 'mongoose';
import { BaseSchema } from '@common/schemas/base.schema';
export type InvoiceDocument = Invoice & Document;
export declare class Invoice extends BaseSchema {
    invoice_number: string;
    order_id: string;
    amount: number;
    status: 'draft' | 'paid';
    custom_fields: Record<string, any>;
}
export declare const InvoiceSchema: any;
