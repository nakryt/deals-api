import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { Deal } from './entities/deal.entity';
import { Client } from '../clients/entities/client.entity';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { DealQueryDto } from './dto/deal-query.dto';

@Injectable()
export class DealsService {
  constructor(
    @InjectRepository(Deal)
    private readonly dealRepository: Repository<Deal>,
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  async create(createDealDto: CreateDealDto): Promise<Deal> {
    const client = await this.clientRepository.findOne({
      where: { id: createDealDto.clientId },
    });

    if (!client) {
      throw new NotFoundException(
        `Клієнта з ID ${createDealDto.clientId} не знайдено`,
      );
    }

    const deal = this.dealRepository.create(createDealDto);
    return await this.dealRepository.save(deal);
  }

  async findAll(query: DealQueryDto) {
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

  async findOne(id: string): Promise<Deal> {
    const deal = await this.dealRepository.findOne({
      where: { id },
      relations: ['client'],
    });

    if (!deal) {
      throw new NotFoundException(`Угоду з ID ${id} не знайдено`);
    }

    return deal;
  }

  async update(id: string, updateDealDto: UpdateDealDto): Promise<Deal> {
    const deal = await this.dealRepository.findOne({
      where: { id },
    });

    if (!deal) {
      throw new NotFoundException(`Угоду з ID ${id} не знайдено`);
    }

    if (updateDealDto.clientId) {
      const client = await this.clientRepository.findOne({
        where: { id: updateDealDto.clientId },
      });

      if (!client) {
        throw new NotFoundException(
          `Клієнта з ID ${updateDealDto.clientId} не знайдено`,
        );
      }
    }

    Object.assign(deal, updateDealDto);
    return await this.dealRepository.save(deal);
  }

  async remove(id: string): Promise<void> {
    const deal = await this.dealRepository.findOne({
      where: { id },
    });

    if (!deal) {
      throw new NotFoundException(`Угоду з ID ${id} не знайдено`);
    }

    await this.dealRepository.remove(deal);
  }

  private buildQuery(query: DealQueryDto): SelectQueryBuilder<Deal> {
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
}
