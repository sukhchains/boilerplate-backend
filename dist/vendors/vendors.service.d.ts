import { Model } from 'mongoose';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';
import { VendorDocument } from './schemas/vendor.schema';
import { TenantsService } from '@tenants/tenants.service';
import { AuditService } from '@audit/audit.service';
import { QueryDto } from '@common/dto/query.dto';
import { QueryBuilderService } from '@common/services/query-builder.service';
export declare class VendorsService {
    private vendorModel;
    private readonly tenantsService;
    private readonly auditService;
    private readonly queryBuilder;
    constructor(vendorModel: Model<VendorDocument>, tenantsService: TenantsService, auditService: AuditService, queryBuilder: QueryBuilderService<VendorDocument>);
    create(createVendorDto: CreateVendorDto, userId: string): Promise<any>;
    findAll(query: QueryDto): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updateVendorDto: UpdateVendorDto, userId: string): Promise<any>;
    remove(id: string, userId: string): Promise<{
        id: string;
    }>;
}
