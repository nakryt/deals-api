import { Test, TestingModule } from '@nestjs/testing';
import { DealsController } from './deals.controller';
import { DealsService } from './deals.service';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { DealQueryDto } from './dto/deal-query.dto';
import { DealStatus } from './entities/deal.entity';

describe('DealsController', () => {
  let controller: DealsController;
  let service: DealsService;

  const mockClient = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Володимир Пестов',
    email: 'volodymyr@example.com',
    phone: '+380971234567',
    createdAt: new Date(),
    updatedAt: new Date(),
    deals: [],
  };

  const mockDeal = {
    id: '550e8400-e29b-41d4-a716-446655440001',
    title: 'Продаж CRM системи',
    amount: 50000,
    status: DealStatus.NEW,
    clientId: mockClient.id,
    client: mockClient,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockDealsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DealsController],
      providers: [
        {
          provide: DealsService,
          useValue: mockDealsService,
        },
      ],
    }).compile();

    controller = module.get<DealsController>(DealsController);
    service = module.get<DealsService>(DealsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a deal', async () => {
      const createDto: CreateDealDto = {
        title: 'Продаж CRM системи',
        amount: 50000,
        status: DealStatus.NEW,
        clientId: mockClient.id,
      };

      mockDealsService.create.mockResolvedValue(mockDeal);

      const result = await controller.create(createDto);

      expect(service.create).toHaveBeenCalledWith(createDto);
      expect(result).toEqual(mockDeal);
    });
  });

  describe('findAll', () => {
    it('should return paginated deals', async () => {
      const query: DealQueryDto = { page: 1, limit: 10 };
      const paginatedResult = {
        data: [mockDeal],
        meta: { total: 1, page: 1, limit: 10, lastPage: 1 },
      };

      mockDealsService.findAll.mockResolvedValue(paginatedResult);

      const result = await controller.findAll(query);

      expect(service.findAll).toHaveBeenCalledWith(query);
      expect(result).toEqual(paginatedResult);
    });

    it('should filter deals by status', async () => {
      const query: DealQueryDto = {
        page: 1,
        limit: 10,
        status: DealStatus.NEW,
      };
      const paginatedResult = {
        data: [mockDeal],
        meta: { total: 1, page: 1, limit: 10, lastPage: 1 },
      };

      mockDealsService.findAll.mockResolvedValue(paginatedResult);

      const result = await controller.findAll(query);

      expect(service.findAll).toHaveBeenCalledWith(query);
      expect(result).toEqual(paginatedResult);
    });

    it('should filter deals by clientId', async () => {
      const query: DealQueryDto = {
        page: 1,
        limit: 10,
        clientId: mockClient.id,
      };
      const paginatedResult = {
        data: [mockDeal],
        meta: { total: 1, page: 1, limit: 10, lastPage: 1 },
      };

      mockDealsService.findAll.mockResolvedValue(paginatedResult);

      const result = await controller.findAll(query);

      expect(service.findAll).toHaveBeenCalledWith(query);
      expect(result).toEqual(paginatedResult);
    });
  });

  describe('findOne', () => {
    it('should return a deal by id', async () => {
      mockDealsService.findOne.mockResolvedValue(mockDeal);

      const result = await controller.findOne(mockDeal.id);

      expect(service.findOne).toHaveBeenCalledWith(mockDeal.id);
      expect(result).toEqual(mockDeal);
    });
  });

  describe('update', () => {
    it('should update a deal', async () => {
      const updateDto: UpdateDealDto = { title: 'Оновлена угода' };
      const updatedDeal = { ...mockDeal, ...updateDto };

      mockDealsService.update.mockResolvedValue(updatedDeal);

      const result = await controller.update(mockDeal.id, updateDto);

      expect(service.update).toHaveBeenCalledWith(mockDeal.id, updateDto);
      expect(result).toEqual(updatedDeal);
    });
  });

  describe('remove', () => {
    it('should remove a deal', async () => {
      mockDealsService.remove.mockResolvedValue(undefined);

      const result = await controller.remove(mockDeal.id);

      expect(service.remove).toHaveBeenCalledWith(mockDeal.id);
      expect(result).toBeUndefined();
    });
  });
});
