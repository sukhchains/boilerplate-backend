import { Document } from 'mongoose';
import { BaseSchema } from '@common/schemas/base.schema';
export type VendorDocument = Vendor & Document;
export declare class Vendor extends BaseSchema {
    vendor_code: string;
    name: string;
    legal_name: string;
    tax_id: string;
    address: string;
    contact_persons: string[];
    default_lead_time_days: number;
    payment_terms: string;
    supported_tax_slabs: string[];
    custom_fields: Record<string, any>;
}
export declare const VendorSchema: any;
