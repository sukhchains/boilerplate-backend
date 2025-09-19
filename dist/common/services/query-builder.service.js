"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueryBuilderService = void 0;
const common_1 = require("@nestjs/common");
let QueryBuilderService = class QueryBuilderService {
    buildQuery(model, queryDto) {
        const { page = 1, limit = 10, sort, filter } = queryDto;
        const query = model.find();
        if (filter) {
            const schemaPaths = Object.keys(model.schema.paths);
            const transformedFilter = {};
            for (const key in filter) {
                if (schemaPaths.includes(key)) {
                    transformedFilter[key] = filter[key];
                }
                else {
                    transformedFilter[`custom_fields.${key}`] = filter[key];
                }
            }
            query.where(transformedFilter);
        }
        if (sort) {
            const [field, order] = sort.split('_');
            query.sort({ [field]: order === 'desc' ? -1 : 1 });
        }
        query.skip((page - 1) * limit).limit(limit);
        return query;
    }
};
exports.QueryBuilderService = QueryBuilderService;
exports.QueryBuilderService = QueryBuilderService = __decorate([
    (0, common_1.Injectable)()
], QueryBuilderService);
//# sourceMappingURL=query-builder.service.js.map