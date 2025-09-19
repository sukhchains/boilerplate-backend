export declare class VendorResponseDto {
    _id: string;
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
    createdAt: Date;
    updatedAt: Date;
}
