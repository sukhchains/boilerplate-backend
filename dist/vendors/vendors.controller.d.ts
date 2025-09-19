import { VendorsService } from './vendors.service';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';
import type { RequestWithUser } from '@common/interfaces/request-with-user.interface';
import { QueryDto } from '@common/dto/query.dto';
export declare class VendorsController {
    private readonly vendorsService;
    constructor(vendorsService: VendorsService);
    create(createVendorDto: CreateVendorDto, req: RequestWithUser): Promise<any>;
    findAll(query: Omit<QueryDto, 'filter'>): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, updateVendorDto: UpdateVendorDto, req: RequestWithUser): Promise<any>;
    remove(id: string, req: RequestWithUser): Promise<{
        id: string;
    }>;
}
