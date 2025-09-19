import { TenantsService } from './tenants.service';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { CreateFieldConfigurationDto } from './dto/create-field-configuration.dto';
import type { RequestWithUser } from '@common/interfaces/request-with-user.interface';
import { QueryDto } from '@common/dto/query.dto';
export declare class TenantsController {
    private readonly tenantsService;
    constructor(tenantsService: TenantsService);
    create(createTenantDto: CreateTenantDto, req: RequestWithUser): Promise<any>;
    findAll(query: Omit<QueryDto, 'filter'>): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTenantDto: UpdateTenantDto, req: RequestWithUser): Promise<any>;
    remove(id: string, req: RequestWithUser): Promise<{
        id: string;
    }>;
    createFieldConfiguration(tenant: string, module: string, createFieldConfigurationDto: CreateFieldConfigurationDto, req: RequestWithUser): Promise<any>;
    getFieldConfiguration(tenant: string, module: string): Promise<any>;
}
