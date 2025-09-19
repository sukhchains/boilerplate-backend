import { Model } from 'mongoose';
import { CreatePurchaseOrderDto } from './dto/create-purchase-order.dto';
import { UpdatePurchaseOrderDto } from './dto/update-purchase-order.dto';
import { PurchaseOrderDocument } from './schemas/purchase-order.schema';
import { TenantsService } from '@tenants/tenants.service';
import { AuditService } from '@audit/audit.service';
import { QueryDto } from '@common/dto/query.dto';
import { QueryBuilderService } from '@common/services/query-builder.service';
export declare class PurchaseOrdersService {
    private purchaseOrderModel;
    private readonly tenantsService;
    private readonly auditService;
    private readonly queryBuilder;
    constructor(purchaseOrderModel: Model<PurchaseOrderDocument>, tenantsService: TenantsService, auditService: AuditService, queryBuilder: QueryBuilderService<PurchaseOrderDocument>);
    create(createPurchaseOrderDto: CreatePurchaseOrderDto, userId: string): Promise<any>;
    findAll(query: QueryDto): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updatePurchaseOrderDto: UpdatePurchaseOrderDto, userId: string): Promise<any>;
    remove(id: string, userId: string): Promise<{
        id: string;
    }>;
    approve(id: string, userId: string): Promise<any>;
}
