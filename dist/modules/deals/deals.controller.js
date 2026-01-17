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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const deals_service_1 = require("./deals.service");
const create_deal_dto_1 = require("./dto/create-deal.dto");
const update_deal_dto_1 = require("./dto/update-deal.dto");
const deal_query_dto_1 = require("./dto/deal-query.dto");
const deal_entity_1 = require("./entities/deal.entity");
let DealsController = class DealsController {
    dealsService;
    constructor(dealsService) {
        this.dealsService = dealsService;
    }
    create(createDealDto) {
        return this.dealsService.create(createDealDto);
    }
    findAll(query) {
        return this.dealsService.findAll(query);
    }
    findOne(id) {
        return this.dealsService.findOne(id);
    }
    update(id, updateDealDto) {
        return this.dealsService.update(id, updateDealDto);
    }
    remove(id) {
        return this.dealsService.remove(id);
    }
};
exports.DealsController = DealsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create deal' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Угоду успішно створено',
        type: deal_entity_1.Deal,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Клієнта не знайдено' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_deal_dto_1.CreateDealDto]),
    __metadata("design:returntype", void 0)
], DealsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all deals' }),
    (0, swagger_1.ApiQuery)({
        name: 'status',
        enum: deal_entity_1.DealStatus,
        required: false,
        description: 'Фільтр за статусом угоди',
    }),
    (0, swagger_1.ApiQuery)({
        name: 'clientId',
        required: false,
        type: String,
        description: 'Фільтр за ID клієнта',
    }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Список угод з пагінацією та фільтрами',
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [deal_query_dto_1.DealQueryDto]),
    __metadata("design:returntype", void 0)
], DealsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get deal by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: 'string', description: 'Deal UUID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Угоду знайдено',
        type: deal_entity_1.Deal,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Угоду не знайдено' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DealsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update deal' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: 'string', description: 'Deal UUID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Угоду успішно оновлено',
        type: deal_entity_1.Deal,
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Угоду або клієнта не знайдено' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_deal_dto_1.UpdateDealDto]),
    __metadata("design:returntype", void 0)
], DealsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: 'Delete deal' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: 'string', description: 'Deal UUID' }),
    (0, swagger_1.ApiResponse)({ status: 204, description: 'Угоду успішно видалено' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Угоду не знайдено' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DealsController.prototype, "remove", null);
exports.DealsController = DealsController = __decorate([
    (0, swagger_1.ApiTags)('deals'),
    (0, common_1.Controller)('deals'),
    __metadata("design:paramtypes", [deals_service_1.DealsService])
], DealsController);
//# sourceMappingURL=deals.controller.js.map