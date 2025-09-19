export declare class FieldConfigurationDto {
    field_id: string;
    label: string;
    type: 'string' | 'enum' | 'boolean' | 'date';
    values?: string[];
    required: boolean;
}
export declare class CreateFieldConfigurationDto {
    fields: FieldConfigurationDto[];
}
