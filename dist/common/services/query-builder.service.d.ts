import { Model } from 'mongoose';
import { QueryDto } from '../dto/query.dto';
export declare class QueryBuilderService<T> {
    buildQuery(model: Model<T>, queryDto: QueryDto): any;
}
