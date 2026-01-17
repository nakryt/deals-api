import { Test, TestingModule } from '@nestjs/testing';
import { ClientsController } from './clients.controller';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { ClientQueryDto } from './dto/client-query.dto';

describe('ClientsController', () => {
  let controller: ClientsController;
  let service: ClientsService;

  const mockClient = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Володимир Пестов',
    email: 'volodymyr@example.com',
    phone: '+380971234567',
    createdAt: new Date(),
    updatedAt: new Date(),
    deals: [],
  };

  const mockClientsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClientsController],
      providers: [
        {
          provide: ClientsService,
          useValue: mockClientsService,
        },
      ],
    }).compile();

    controller = module.get<ClientsController>(ClientsController);
    service = module.get<ClientsService>(ClientsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a client', async () => {
      const createDto: CreateClientDto = {
        name: 'Володимир Пестов',
        email: 'volodymyr@example.com',
        phone: '+380971234567',
      };

      mockClientsService.create.mockResolvedValue(mockClient);

      const result = await controller.create(createDto);

      expect(service.create).toHaveBeenCalledWith(createDto);
      expect(result).toEqual(mockClient);
    });
  });

  describe('findAll', () => {
    it('should return paginated clients', async () => {
      const query: ClientQueryDto = { page: 1, limit: 10 };
      const paginatedResult = {
        data: [mockClient],
        meta: { total: 1, page: 1, limit: 10, lastPage: 1 },
      };

      mockClientsService.findAll.mockResolvedValue(paginatedResult);

      const result = await controller.findAll(query);

      expect(service.findAll).toHaveBeenCalledWith(query);
      expect(result).toEqual(paginatedResult);
    });
  });

  describe('findOne', () => {
    it('should return a client by id', async () => {
      mockClientsService.findOne.mockResolvedValue(mockClient);

      const result = await controller.findOne(mockClient.id);

      expect(service.findOne).toHaveBeenCalledWith(mockClient.id);
      expect(result).toEqual(mockClient);
    });
  });

  describe('update', () => {
    it('should update a client', async () => {
      const updateDto: UpdateClientDto = { name: 'Тарас Петренко' };
      const updatedClient = { ...mockClient, ...updateDto };

      mockClientsService.update.mockResolvedValue(updatedClient);

      const result = await controller.update(mockClient.id, updateDto);

      expect(service.update).toHaveBeenCalledWith(mockClient.id, updateDto);
      expect(result).toEqual(updatedClient);
    });
  });

  describe('remove', () => {
    it('should remove a client', async () => {
      mockClientsService.remove.mockResolvedValue(undefined);

      const result = await controller.remove(mockClient.id);

      expect(service.remove).toHaveBeenCalledWith(mockClient.id);
      expect(result).toBeUndefined();
    });
  });
});
