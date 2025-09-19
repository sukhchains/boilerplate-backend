import { Document } from 'mongoose';
export type FieldConfigurationDocument = FieldConfiguration & Document;
export declare class FieldConfiguration {
    field_id: string;
    label: string;
    type: 'string' | 'enum' | 'boolean' | 'date';
    values?: string[];
    required: boolean;
}
export declare const FieldConfigurationSchema: any;
