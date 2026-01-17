import { Client } from '../../clients/entities/client.entity';
export declare enum DealStatus {
    NEW = "NEW",
    IN_PROGRESS = "IN_PROGRESS",
    WON = "WON",
    LOST = "LOST"
}
export declare class Deal {
    id: string;
    title: string;
    amount: number;
    status: DealStatus;
    clientId: string;
    client: Client;
    createdAt: Date;
    updatedAt: Date;
}
