import { InvoicesService } from './invoices.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import type { RequestWithUser } from '@common/interfaces/request-with-user.interface';
import { QueryDto } from '@common/dto/query.dto';
export declare class InvoicesController {
    private readonly invoicesService;
    constructor(invoicesService: InvoicesService);
    create(createInvoiceDto: CreateInvoiceDto, req: RequestWithUser): Promise<any>;
    findAll(query: Omit<QueryDto, 'filter'>): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updateInvoiceDto: UpdateInvoiceDto, req: RequestWithUser): Promise<any>;
    remove(id: string, req: RequestWithUser): Promise<{
        id: string;
    }>;
    pay(id: string, req: RequestWithUser): Promise<any>;
}
