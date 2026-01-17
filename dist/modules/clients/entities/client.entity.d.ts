import { Deal } from '../../deals/entities/deal.entity';
export declare class Client {
    id: string;
    name: string;
    email: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
    deals: Deal[];
}
