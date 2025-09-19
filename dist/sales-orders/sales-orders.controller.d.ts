import { SalesOrdersService } from './sales-orders.service';
import { CreateSalesOrderDto } from './dto/create-sales-order.dto';
import { UpdateSalesOrderDto } from './dto/update-sales-order.dto';
import type { RequestWithUser } from '@common/interfaces/request-with-user.interface';
import { QueryDto } from '@common/dto/query.dto';
export declare class SalesOrdersController {
    private readonly salesOrdersService;
    constructor(salesOrdersService: SalesOrdersService);
    create(createSalesOrderDto: CreateSalesOrderDto, req: RequestWithUser): Promise<any>;
    findAll(query: Omit<QueryDto, 'filter'>): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updateSalesOrderDto: UpdateSalesOrderDto, req: RequestWithUser): Promise<any>;
    remove(id: string, req: RequestWithUser): Promise<{
        id: string;
    }>;
    ship(id: string, req: RequestWithUser): Promise<any>;
    invoice(id: string, req: RequestWithUser): Promise<any>;
}
