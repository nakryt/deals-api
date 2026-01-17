import { DealStatus } from '../entities/deal.entity';
export declare class CreateDealDto {
    title: string;
    amount: number;
    status: DealStatus;
    clientId: string;
}
