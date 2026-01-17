import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { DealsService } from './deals.service';
import { Deal, DealStatus } from './entities/deal.entity';
import { Client } from '../clients/entities/client.entity';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { DealQueryDto } from './dto/deal-query.dto';

describe('DealsService', () => {
  let service: DealsService;
  let dealRepository: Repository<Deal>;
  let clientRepository: Repository<Client>;

  const mockClient: Client = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Володимир Пестов',
    email: 'volodymyr@example.com',
    phone: '+380971234567',
    createdAt: new Date(),
    updatedAt: new Date(),
    deals: [],
  };

  const mockDeal: Deal = {
    id: '550e8400-e29b-41d4-a716-446655440001',
    title: 'Продаж CRM',
    amount: 50000,
    status: DealStatus.NEW,
    clientId: mockClient.id,
    client: mockClient,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockDealRepository = {
    findOne: jest.fn(),
    find: jest.fn(),
    findAndCount: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    remove: jest.fn(),
    createQueryBuilder: jest.fn(),
  };

  const mockClientRepository = {
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DealsService,
        {
          provide: getRepositoryToken(Deal),
          useValue: mockDealRepository,
        },
        {
          provide: getRepositoryToken(Client),
          useValue: mockClientRepository,
        },
      ],
    }).compile();

    service = module.get<DealsService>(DealsService);
    dealRepository = module.get<Repository<Deal>>(getRepositoryToken(Deal));
    clientRepository = module.get<Repository<Client>>(
      getRepositoryToken(Client),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    const createDto: CreateDealDto = {
      title: 'Продаж CRM',
      amount: 50000,
      status: DealStatus.NEW,
      clientId: mockClient.id,
    };

    it('should create a new deal', async () => {
      mockClientRepository.findOne.mockResolvedValue(mockClient);
      mockDealRepository.create.mockReturnValue(mockDeal);
      mockDealRepository.save.mockResolvedValue(mockDeal);

      const result = await service.create(createDto);

      expect(mockClientRepository.findOne).toHaveBeenCalledWith({
        where: { id: createDto.clientId },
      });
      expect(mockDealRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockDealRepository.save).toHaveBeenCalledWith(mockDeal);
      expect(result).toEqual(mockDeal);
    });

    it('should throw NotFoundException if client not found', async () => {
      mockClientRepository.findOne.mockResolvedValue(null);

      await expect(service.create(createDto)).rejects.toThrow(
        NotFoundException,
      );
      expect(mockDealRepository.save).not.toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return paginated deals', async () => {
      const queryDto: DealQueryDto = { page: 1, limit: 10 };
      const deals = [mockDeal];
      const total = 1;

      const mockQueryBuilder = {
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getManyAndCount: jest.fn().mockResolvedValue([deals, total]),
      };

      mockDealRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);

      const result = await service.findAll(queryDto);

      expect(result).toEqual({
        data: deals,
        meta: {
          total: 1,
          page: 1,
          limit: 10,
          lastPage: 1,
        },
      });
    });

    it('should filter by status', async () => {
      const queryDto: DealQueryDto = {
        page: 1,
        limit: 10,
        status: DealStatus.WON,
      };

      const mockQueryBuilder = {
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getManyAndCount: jest.fn().mockResolvedValue([[], 0]),
      };

      mockDealRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);

      await service.findAll(queryDto);

      expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
        'deal.status = :status',
        { status: DealStatus.WON },
      );
    });

    it('should filter by clientId', async () => {
      const queryDto: DealQueryDto = {
        page: 1,
        limit: 10,
        clientId: mockClient.id,
      };

      const mockQueryBuilder = {
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getManyAndCount: jest.fn().mockResolvedValue([[], 0]),
      };

      mockDealRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);

      await service.findAll(queryDto);

      expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
        'deal.clientId = :clientId',
        { clientId: mockClient.id },
      );
    });
  });

  describe('findOne', () => {
    it('should return a deal with client', async () => {
      mockDealRepository.findOne.mockResolvedValue(mockDeal);

      const result = await service.findOne(mockDeal.id);

      expect(mockDealRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockDeal.id },
        relations: ['client'],
      });
      expect(result).toEqual(mockDeal);
    });

    it('should throw NotFoundException if deal not found', async () => {
      mockDealRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    const updateDto: UpdateDealDto = {
      title: 'Оновлена угода',
    };

    it('should update a deal', async () => {
      const updatedDeal = { ...mockDeal, ...updateDto };
      mockDealRepository.findOne.mockResolvedValue(mockDeal);
      mockDealRepository.save.mockResolvedValue(updatedDeal);

      const result = await service.update(mockDeal.id, updateDto);

      expect(mockDealRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockDeal.id },
      });
      expect(mockDealRepository.save).toHaveBeenCalled();
      expect(result.title).toBe(updateDto.title);
    });

    it('should throw NotFoundException if deal not found', async () => {
      mockDealRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update('non-existent-id', updateDto),
      ).rejects.toThrow(NotFoundException);
    });

    it('should verify client exists when clientId is updated', async () => {
      const updateDto: UpdateDealDto = { clientId: 'new-client-id' };
      mockDealRepository.findOne.mockResolvedValue(mockDeal);
      mockClientRepository.findOne.mockResolvedValue(mockClient);
      mockDealRepository.save.mockResolvedValue(mockDeal);

      await service.update(mockDeal.id, updateDto);

      expect(mockClientRepository.findOne).toHaveBeenCalledWith({
        where: { id: updateDto.clientId },
      });
    });

    it('should throw NotFoundException if new client not found', async () => {
      const updateDto: UpdateDealDto = { clientId: 'non-existent-client' };
      mockDealRepository.findOne.mockResolvedValue(mockDeal);
      mockClientRepository.findOne.mockResolvedValue(null);

      await expect(service.update(mockDeal.id, updateDto)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('should remove a deal', async () => {
      mockDealRepository.findOne.mockResolvedValue(mockDeal);
      mockDealRepository.remove.mockResolvedValue(mockDeal);

      await service.remove(mockDeal.id);

      expect(mockDealRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockDeal.id },
      });
      expect(mockDealRepository.remove).toHaveBeenCalledWith(mockDeal);
    });

    it('should throw NotFoundException if deal not found', async () => {
      mockDealRepository.findOne.mockResolvedValue(null);

      await expect(service.remove('non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
      expect(mockDealRepository.remove).not.toHaveBeenCalled();
    });
  });
});
