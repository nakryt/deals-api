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
exports.DealsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const deal_entity_1 = require("./entities/deal.entity");
const client_entity_1 = require("../clients/entities/client.entity");
let DealsService = class DealsService {
    dealRepository;
    clientRepository;
    constructor(dealRepository, clientRepository) {
        this.dealRepository = dealRepository;
        this.clientRepository = clientRepository;
    }
    async create(createDealDto) {
        const client = await this.clientRepository.findOne({
            where: { id: createDealDto.clientId },
        });
        if (!client) {
            throw new common_1.NotFoundException(`Клієнта з ID ${createDealDto.clientId} не знайдено`);
        }
        const deal = this.dealRepository.create(createDealDto);
        return await this.dealRepository.save(deal);
    }
    async findAll(query) {
        const { page = 1, limit = 10, status, clientId } = query;
        const skip = (page - 1) * limit;
        const queryBuilder = this.buildQuery(query);
        queryBuilder.skip(skip).take(limit);
        const [data, total] = await queryBuilder.getManyAndCount();
        const lastPage = Math.ceil(total / limit);
        return {
            data,
            meta: {
                total,
                page,
                limit,
                lastPage,
            },
        };
    }
    async findOne(id) {
        const deal = await this.dealRepository.findOne({
            where: { id },
            relations: ['client'],
        });
        if (!deal) {
            throw new common_1.NotFoundException(`Угоду з ID ${id} не знайдено`);
        }
        return deal;
    }
    async update(id, updateDealDto) {
        const deal = await this.dealRepository.findOne({
            where: { id },
        });
        if (!deal) {
            throw new common_1.NotFoundException(`Угоду з ID ${id} не знайдено`);
        }
        if (updateDealDto.clientId) {
            const client = await this.clientRepository.findOne({
                where: { id: updateDealDto.clientId },
            });
            if (!client) {
                throw new common_1.NotFoundException(`Клієнта з ID ${updateDealDto.clientId} не знайдено`);
            }
        }
        Object.assign(deal, updateDealDto);
        return await this.dealRepository.save(deal);
    }
    async remove(id) {
        const deal = await this.dealRepository.findOne({
            where: { id },
        });
        if (!deal) {
            throw new common_1.NotFoundException(`Угоду з ID ${id} не знайдено`);
        }
        await this.dealRepository.remove(deal);
    }
    buildQuery(query) {
        const { status, clientId } = query;
        const queryBuilder = this.dealRepository
            .createQueryBuilder('deal')
            .leftJoinAndSelect('deal.client', 'client');
        if (status) {
            queryBuilder.andWhere('deal.status = :status', { status });
        }
        if (clientId) {
            queryBuilder.andWhere('deal.clientId = :clientId', { clientId });
        }
        return queryBuilder;
    }
};
exports.DealsService = DealsService;
exports.DealsService = DealsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(deal_entity_1.Deal)),
    __param(1, (0, typeorm_1.InjectRepository)(client_entity_1.Client)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DealsService);
//# sourceMappingURL=deals.service.js.map