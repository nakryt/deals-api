"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Deal = exports.DealStatus = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const client_entity_1 = require("../../clients/entities/client.entity");
var DealStatus;
(function (DealStatus) {
    DealStatus["NEW"] = "NEW";
    DealStatus["IN_PROGRESS"] = "IN_PROGRESS";
    DealStatus["WON"] = "WON";
    DealStatus["LOST"] = "LOST";
})(DealStatus || (exports.DealStatus = DealStatus = {}));
let Deal = class Deal {
    id;
    title;
    amount;
    status;
    clientId;
    client;
    createdAt;
    updatedAt;
};
exports.Deal = Deal;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Унікальний ідентифікатор угоди',
        example: '550e8400-e29b-41d4-a716-446655440001',
    }),
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Deal.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Назва угоди',
        example: 'Продаж CRM системи',
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: false }),
    __metadata("design:type", String)
], Deal.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Сума угоди',
        example: 50000,
    }),
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, nullable: false }),
    __metadata("design:type", Number)
], Deal.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Статус угоди',
        example: DealStatus.NEW,
        enum: DealStatus,
    }),
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: DealStatus,
        default: DealStatus.NEW,
    }),
    __metadata("design:type", String)
], Deal.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID клієнта',
        example: '550e8400-e29b-41d4-a716-446655440000',
    }),
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Deal.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Клієнт',
        type: () => client_entity_1.Client,
    }),
    (0, typeorm_1.ManyToOne)(() => client_entity_1.Client, (client) => client.deals, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'clientId' }),
    __metadata("design:type", client_entity_1.Client)
], Deal.prototype, "client", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Дата створення запису',
        example: '2025-11-26T00:00:00.000Z',
    }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Deal.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Дата останнього оновлення',
        example: '2025-11-26T00:00:00.000Z',
    }),
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Deal.prototype, "updatedAt", void 0);
exports.Deal = Deal = __decorate([
    (0, typeorm_1.Entity)('deals')
], Deal);
//# sourceMappingURL=deal.entity.js.map