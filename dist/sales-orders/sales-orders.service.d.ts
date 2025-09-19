import { Model } from 'mongoose';
import { CreateSalesOrderDto } from './dto/create-sales-order.dto';
import { UpdateSalesOrderDto } from './dto/update-sales-order.dto';
import { SalesOrderDocument } from './schemas/sales-order.schema';
import { TenantsService } from '@tenants/tenants.service';
import { AuditService } from '@audit/audit.service';
import { QueryDto } from '@common/dto/query.dto';
import { QueryBuilderService } from '@common/services/query-builder.service';
export declare class SalesOrdersService {
    private salesOrderModel;
    private readonly tenantsService;
    private readonly auditService;
    private readonly queryBuilder;
    constructor(salesOrderModel: Model<SalesOrderDocument>, tenantsService: TenantsService, auditService: AuditService, queryBuilder: QueryBuilderService<SalesOrderDocument>);
    create(createSalesOrderDto: CreateSalesOrderDto, userId: string): Promise<any>;
    findAll(query: QueryDto): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updateSalesOrderDto: UpdateSalesOrderDto, userId: string): Promise<any>;
    remove(id: string, userId: string): Promise<{
        id: string;
    }>;
    ship(id: string, userId: string): Promise<any>;
    invoice(id: string, userId: string): Promise<any>;
}
