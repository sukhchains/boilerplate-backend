import { Model } from 'mongoose';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { CreateFieldConfigurationDto } from './dto/create-field-configuration.dto';
import { TenantDocument } from './schemas/tenant.schema';
import { AuditService } from '@audit/audit.service';
import { QueryDto } from '@common/dto/query.dto';
import { QueryBuilderService } from '@common/services/query-builder.service';
export declare class TenantsService {
    private tenantModel;
    private readonly auditService;
    private readonly queryBuilder;
    constructor(tenantModel: Model<TenantDocument>, auditService: AuditService, queryBuilder: QueryBuilderService<TenantDocument>);
    create(createTenantDto: CreateTenantDto, userId: string): Promise<any>;
    findAll(query: QueryDto): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTenantDto: UpdateTenantDto, userId: string): Promise<any>;
    remove(id: string, userId: string): Promise<{
        id: string;
    }>;
    createFieldConfiguration(tenantId: string, module: string, createFieldConfigurationDto: CreateFieldConfigurationDto, userId: string): Promise<any>;
    getFieldConfiguration(tenantId: string, module: string): Promise<any>;
}
