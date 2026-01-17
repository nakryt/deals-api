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
exports.ClientsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const client_entity_1 = require("./entities/client.entity");
let ClientsService = class ClientsService {
    clientRepository;
    constructor(clientRepository) {
        this.clientRepository = clientRepository;
    }
    async create(createClientDto) {
        const existingClient = await this.clientRepository.findOne({
            where: { email: createClientDto.email },
        });
        if (existingClient) {
            throw new common_1.ConflictException('Email вже використовується');
        }
        const client = this.clientRepository.create(createClientDto);
        return await this.clientRepository.save(client);
    }
    async findAll(query) {
        const { page = 1, limit = 10 } = query;
        const skip = (page - 1) * limit;
        const [data, total] = await this.clientRepository.findAndCount({
            skip,
            take: limit,
        });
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
        const client = await this.clientRepository.findOne({
            where: { id },
            relations: ['deals'],
        });
        if (!client) {
            throw new common_1.NotFoundException(`Клієнта з ID ${id} не знайдено`);
        }
        return client;
    }
    async update(id, updateClientDto) {
        const client = await this.clientRepository.findOne({
            where: { id },
        });
        if (!client) {
            throw new common_1.NotFoundException(`Клієнта з ID ${id} не знайдено`);
        }
        if (updateClientDto.email && updateClientDto.email !== client.email) {
            const existingClient = await this.clientRepository.findOne({
                where: { email: updateClientDto.email },
            });
            if (existingClient) {
                throw new common_1.ConflictException('Email вже використовується');
            }
        }
        Object.assign(client, updateClientDto);
        return await this.clientRepository.save(client);
    }
    async remove(id) {
        const client = await this.clientRepository.findOne({
            where: { id },
        });
        if (!client) {
            throw new common_1.NotFoundException(`Клієнта з ID ${id} не знайдено`);
        }
        await this.clientRepository.remove(client);
    }
};
exports.ClientsService = ClientsService;
exports.ClientsService = ClientsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(client_entity_1.Client)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ClientsService);
//# sourceMappingURL=clients.service.js.map