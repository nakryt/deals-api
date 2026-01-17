import { Repository } from 'typeorm';
import { Deal } from './entities/deal.entity';
import { Client } from '../clients/entities/client.entity';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { DealQueryDto } from './dto/deal-query.dto';
export declare class DealsService {
    private readonly dealRepository;
    private readonly clientRepository;
    constructor(dealRepository: Repository<Deal>, clientRepository: Repository<Client>);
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
    private buildQuery;
}
