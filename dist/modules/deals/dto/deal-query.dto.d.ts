import { DealStatus } from '../entities/deal.entity';
export declare class DealQueryDto {
    status?: DealStatus;
    clientId?: string;
    page?: number;
    limit?: number;
}
