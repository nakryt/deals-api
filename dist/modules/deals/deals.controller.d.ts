import { DealsService } from './deals.service';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { DealQueryDto } from './dto/deal-query.dto';
import { Deal } from './entities/deal.entity';
export declare class DealsController {
    private readonly dealsService;
    constructor(dealsService: DealsService);
    create(createDealDto: CreateDealDto): Promise<Deal>;
    findAll(query: DealQueryDto): Promise<{
        data: Deal[];
        meta: {
            total: number;
            page: number;
            limit: number;
            lastPage: number;
        };
    }>;
    findOne(id: string): Promise<Deal>;
    update(id: string, updateDealDto: UpdateDealDto): Promise<Deal>;
    remove(id: string): Promise<void>;
}
