import { PurchaseOrdersService } from './purchase-orders.service';
import { CreatePurchaseOrderDto } from './dto/create-purchase-order.dto';
import { UpdatePurchaseOrderDto } from './dto/update-purchase-order.dto';
import type { RequestWithUser } from '@common/interfaces/request-with-user.interface';
import { QueryDto } from '@common/dto/query.dto';
export declare class PurchaseOrdersController {
    private readonly purchaseOrdersService;
    constructor(purchaseOrdersService: PurchaseOrdersService);
    create(createPurchaseOrderDto: CreatePurchaseOrderDto, req: RequestWithUser): Promise<any>;
    findAll(query: Omit<QueryDto, 'filter'>): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updatePurchaseOrderDto: UpdatePurchaseOrderDto, req: RequestWithUser): Promise<any>;
    remove(id: string, req: RequestWithUser): Promise<{
        id: string;
    }>;
    approve(id: string, req: RequestWithUser): Promise<any>;
}
