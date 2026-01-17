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
exports.CreateDealDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const deal_entity_1 = require("../entities/deal.entity");
class CreateDealDto {
    title;
    amount;
    status;
    clientId;
}
exports.CreateDealDto = CreateDealDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Назва угоди',
        example: 'Продаж CRM системи',
    }),
    (0, class_validator_1.IsString)({ message: 'Назва повинна бути рядком' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Назва не може бути порожньою' }),
    __metadata("design:type", String)
], CreateDealDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Сума угоди',
        example: 50000,
    }),
    (0, class_validator_1.IsNumber)({}, { message: 'Сума повинна бути числом' }),
    (0, class_validator_1.IsPositive)({ message: 'Сума повинна бути додатним числом' }),
    __metadata("design:type", Number)
], CreateDealDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Статус угоди',
        enum: deal_entity_1.DealStatus,
        example: deal_entity_1.DealStatus.NEW,
    }),
    (0, class_validator_1.IsEnum)(deal_entity_1.DealStatus, { message: 'Невірний статус угоди' }),
    __metadata("design:type", String)
], CreateDealDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID клієнта',
        example: '550e8400-e29b-41d4-a716-446655440000',
    }),
    (0, class_validator_1.IsUUID)('4', { message: 'ID клієнта повинен бути валідним UUID' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'ID клієнта не може бути порожнім' }),
    __metadata("design:type", String)
], CreateDealDto.prototype, "clientId", void 0);
//# sourceMappingURL=create-deal.dto.js.map