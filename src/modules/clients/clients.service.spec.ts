import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { Client } from './entities/client.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { ClientQueryDto } from './dto/client-query.dto';

describe('ClientsService', () => {
  let service: ClientsService;
  let repository: Repository<Client>;

  const mockClient: Client = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Володимир Пестов',
    email: 'volodymyr.pestov@example.com',
    phone: '+380971234567',
    createdAt: new Date(),
    updatedAt: new Date(),
    deals: [],
  };

  const mockRepository = {
    findOne: jest.fn(),
    find: jest.fn(),
    findAndCount: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClientsService,
        {
          provide: getRepositoryToken(Client),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ClientsService>(ClientsService);
    repository = module.get<Repository<Client>>(getRepositoryToken(Client));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    const createDto: CreateClientDto = {
      name: 'Володимир Пестов',
      email: 'volodymyr.pestov@example.com',
      phone: '+380971234567',
    };

    it('should create a new client', async () => {
      mockRepository.findOne.mockResolvedValue(null);
      mockRepository.create.mockReturnValue(mockClient);
      mockRepository.save.mockResolvedValue(mockClient);

      const result = await service.create(createDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { email: createDto.email },
      });
      expect(mockRepository.create).toHaveBeenCalledWith(createDto);
      expect(mockRepository.save).toHaveBeenCalledWith(mockClient);
      expect(result).toEqual(mockClient);
    });

    it('should throw ConflictException if email already exists', async () => {
      mockRepository.findOne.mockResolvedValue(mockClient);

      await expect(service.create(createDto)).rejects.toThrow(
        ConflictException,
      );
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { email: createDto.email },
      });
      expect(mockRepository.save).not.toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    const queryDto: ClientQueryDto = { page: 1, limit: 10 };

    it('should return paginated clients', async () => {
      const clients = [mockClient];
      const total = 1;
      mockRepository.findAndCount.mockResolvedValue([clients, total]);

      const result = await service.findAll(queryDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        skip: 0,
        take: 10,
      });
      expect(result).toEqual({
        data: clients,
        meta: {
          total: 1,
          page: 1,
          limit: 10,
          lastPage: 1,
        },
      });
    });

    it('should handle pagination correctly', async () => {
      const queryDto: ClientQueryDto = { page: 2, limit: 5 };
      mockRepository.findAndCount.mockResolvedValue([[], 15]);

      const result = await service.findAll(queryDto);

      expect(mockRepository.findAndCount).toHaveBeenCalledWith({
        skip: 5,
        take: 5,
      });
      expect(result.meta.lastPage).toBe(3);
    });
  });

  describe('findOne', () => {
    it('should return a client with deals', async () => {
      mockRepository.findOne.mockResolvedValue(mockClient);

      const result = await service.findOne(mockClient.id);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockClient.id },
        relations: ['deals'],
      });
      expect(result).toEqual(mockClient);
    });

    it('should throw NotFoundException if client not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    const updateDto: UpdateClientDto = {
      name: 'Тарас Петренко',
    };

    it('should update a client', async () => {
      const updatedClient = { ...mockClient, ...updateDto };
      mockRepository.findOne.mockResolvedValue(mockClient);
      mockRepository.save.mockResolvedValue(updatedClient);

      const result = await service.update(mockClient.id, updateDto);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockClient.id },
      });
      expect(mockRepository.save).toHaveBeenCalled();
      expect(result.name).toBe(updateDto.name);
    });

    it('should throw NotFoundException if client not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update('non-existent-id', updateDto),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw ConflictException if email already exists', async () => {
      const updateDto: UpdateClientDto = { email: 'existing@example.com' };
      const anotherClient = { ...mockClient, id: 'another-id' };

      mockRepository.findOne
        .mockResolvedValueOnce(mockClient)
        .mockResolvedValueOnce(anotherClient);

      await expect(
        service.update(mockClient.id, updateDto),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('remove', () => {
    it('should remove a client', async () => {
      mockRepository.findOne.mockResolvedValue(mockClient);
      mockRepository.remove.mockResolvedValue(mockClient);

      await service.remove(mockClient.id);

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: mockClient.id },
      });
      expect(mockRepository.remove).toHaveBeenCalledWith(mockClient);
    });

    it('should throw NotFoundException if client not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.remove('non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
      expect(mockRepository.remove).not.toHaveBeenCalled();
    });
  });
});
