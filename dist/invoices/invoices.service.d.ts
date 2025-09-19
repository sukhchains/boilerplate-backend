import { Model } from 'mongoose';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { InvoiceDocument } from './schemas/invoice.schema';
import { TenantsService } from '@tenants/tenants.service';
import { AuditService } from '@audit/audit.service';
import { QueryDto } from '@common/dto/query.dto';
import { QueryBuilderService } from '@common/services/query-builder.service';
export declare class InvoicesService {
    private invoiceModel;
    private readonly tenantsService;
    private readonly auditService;
    private readonly queryBuilder;
    constructor(invoiceModel: Model<InvoiceDocument>, tenantsService: TenantsService, auditService: AuditService, queryBuilder: QueryBuilderService<InvoiceDocument>);
    create(createInvoiceDto: CreateInvoiceDto, userId: string): Promise<any>;
    findAll(query: QueryDto): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updateInvoiceDto: UpdateInvoiceDto, userId: string): Promise<any>;
    remove(id: string, userId: string): Promise<{
        id: string;
    }>;
    pay(id: string, userId: string): Promise<any>;
}
