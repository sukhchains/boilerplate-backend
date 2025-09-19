import { Document } from 'mongoose';
import { BaseSchema } from '@common/schemas/base.schema';
export type AuditLogDocument = AuditLog & Document;
export declare class AuditLog extends BaseSchema {
    timestamp: Date;
    userId: string;
    action: string;
    entity: string;
    entityId: string;
    oldValue: Record<string, any>;
    newValue: Record<string, any>;
    tenantId: string;
}
export declare const AuditLogSchema: any;
