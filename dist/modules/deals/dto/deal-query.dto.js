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
exports.DealQueryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const deal_entity_1 = require("../entities/deal.entity");
class DealQueryDto {
    status;
    clientId;
    page = 1;
    limit = 10;
}
exports.DealQueryDto = DealQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Фільтр за статусом угоди',
        enum: deal_entity_1.DealStatus,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(deal_entity_1.DealStatus, { message: 'Невірний статус угоди' }),
    __metadata("design:type", String)
], DealQueryDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Фільтр за ID клієнта',
        example: '550e8400-e29b-41d4-a716-446655440000',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)('4', { message: 'ID клієнта повинен бути валідним UUID' }),
    __metadata("design:type", String)
], DealQueryDto.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Номер сторінки',
        example: 1,
        required: false,
        default: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Номер сторінки повинен бути цілим числом' }),
    (0, class_validator_1.Min)(1, { message: 'Номер сторінки повинен бути не менше 1' }),
    __metadata("design:type", Number)
], DealQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Кількість записів на сторінці',
        example: 10,
        required: false,
        default: 10,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Ліміт повинен бути цілим числом' }),
    (0, class_validator_1.Min)(1, { message: 'Ліміт повинен бути не менше 1' }),
    (0, class_validator_1.Max)(100, { message: 'Ліміт не може перевищувати 100' }),
    __metadata("design:type", Number)
], DealQueryDto.prototype, "limit", void 0);
//# sourceMappingURL=deal-query.dto.js.map