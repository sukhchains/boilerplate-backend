import { Model } from 'mongoose';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { Logger } from 'winston';
import { AuditLogDocument } from './schemas/audit-log.schema';
export declare class AuditService {
    private auditLogModel;
    private readonly logger;
    constructor(auditLogModel: Model<AuditLogDocument>, logger: Logger);
    log<T>(logData: CreateAuditLogDto<T>): Promise<void>;
}
