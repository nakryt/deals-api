import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter';
import { DealStatus } from '../src/modules/deals/entities/deal.entity';

describe('Deals (e2e)', () => {
  let app: INestApplication;
  let testClientId: string;
  let createdDealId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.setGlobalPrefix('api');
    app.useGlobalFilters(new HttpExceptionFilter());
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
          enableImplicitConversion: true,
        },
      }),
    );

    await app.init();

    const client = await request(app.getHttpServer())
      .post('/api/clients')
      .send({
        name: 'Test Client for Deals',
        email: `deals-client-${Date.now()}@example.com`,
        phone: '+380971234567',
      })
      .expect(201);

    testClientId = client.body.id;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /api/deals', () => {
    it('should create a deal with valid data (201)', async () => {
      const createDealDto = {
        title: 'Test Deal',
        amount: 50000,
        status: DealStatus.NEW,
        clientId: testClientId,
      };

      const response = await request(app.getHttpServer())
        .post('/api/deals')
        .send(createDealDto)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.title).toBe(createDealDto.title);
      expect(Number(response.body.amount)).toBe(createDealDto.amount);
      expect(response.body.status).toBe(createDealDto.status);
      expect(response.body.clientId).toBe(createDealDto.clientId);
      expect(response.body).toHaveProperty('createdAt');
      expect(response.body).toHaveProperty('updatedAt');

      createdDealId = response.body.id;
    });

    it('should return 404 for invalid clientId', async () => {
      const fakeClientId = '550e8400-e29b-41d4-a716-446655440000';
      const createDealDto = {
        title: 'Deal with Invalid Client',
        amount: 10000,
        status: DealStatus.NEW,
        clientId: fakeClientId,
      };

      const response = await request(app.getHttpServer())
        .post('/api/deals')
        .send(createDealDto)
        .expect(404);

      expect(response.body.message).toContain('не знайдено');
    });

    it('should reject invalid deal status (400)', async () => {
      const createDealDto = {
        title: 'Deal with Invalid Status',
        amount: 10000,
        status: 'INVALID_STATUS',
        clientId: testClientId,
      };

      await request(app.getHttpServer())
        .post('/api/deals')
        .send(createDealDto)
        .expect(400);
    });

    it('should reject negative amount (400)', async () => {
      const createDealDto = {
        title: 'Negative Amount Deal',
        amount: -1000,
        status: DealStatus.NEW,
        clientId: testClientId,
      };

      await request(app.getHttpServer())
        .post('/api/deals')
        .send(createDealDto)
        .expect(400);
    });

    it('should reject missing required fields (400)', async () => {
      const createDealDto = {
        title: 'Incomplete Deal',
      };

      await request(app.getHttpServer())
        .post('/api/deals')
        .send(createDealDto)
        .expect(400);
    });
  });

  describe('GET /api/deals', () => {
    beforeAll(async () => {
      const deals = [
        {
          title: 'New Deal 1',
          amount: 10000,
          status: DealStatus.NEW,
          clientId: testClientId,
        },
        {
          title: 'In Progress Deal',
          amount: 20000,
          status: DealStatus.IN_PROGRESS,
          clientId: testClientId,
        },
        {
          title: 'Won Deal',
          amount: 30000,
          status: DealStatus.WON,
          clientId: testClientId,
        },
        {
          title: 'Lost Deal',
          amount: 15000,
          status: DealStatus.LOST,
          clientId: testClientId,
        },
      ];

      for (const deal of deals) {
        await request(app.getHttpServer())
          .post('/api/deals')
          .send(deal)
          .expect(201);
      }
    });

    it('should return paginated list of deals', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/deals')
        .query({ page: 1, limit: 10 })
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('meta');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.meta).toHaveProperty('total');
      expect(response.body.meta).toHaveProperty('page');
      expect(response.body.meta).toHaveProperty('limit');
      expect(response.body.meta).toHaveProperty('lastPage');
      expect(response.body.meta.page).toBe(1);
      expect(response.body.meta.limit).toBe(10);
    });

    it('should filter deals by status', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/deals')
        .query({ status: DealStatus.WON })
        .expect(200);

      expect(response.body.data.length).toBeGreaterThan(0);
      response.body.data.forEach((deal: any) => {
        expect(deal.status).toBe(DealStatus.WON);
      });
    });

    it('should filter deals by clientId', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/deals')
        .query({ clientId: testClientId })
        .expect(200);

      expect(response.body.data.length).toBeGreaterThan(0);
      response.body.data.forEach((deal: any) => {
        expect(deal.clientId).toBe(testClientId);
      });
    });

    it('should filter by both status and clientId', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/deals')
        .query({
          status: DealStatus.NEW,
          clientId: testClientId,
        })
        .expect(200);

      response.body.data.forEach((deal: any) => {
        expect(deal.status).toBe(DealStatus.NEW);
        expect(deal.clientId).toBe(testClientId);
      });
    });

    it('should include client data in response', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/deals')
        .query({ clientId: testClientId, limit: 1 })
        .expect(200);

      if (response.body.data.length > 0) {
        expect(response.body.data[0]).toHaveProperty('client');
        expect(response.body.data[0].client).toHaveProperty('name');
        expect(response.body.data[0].client).toHaveProperty('email');
      }
    });

    it('should respect pagination parameters', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/deals')
        .query({ page: 1, limit: 2 })
        .expect(200);

      expect(response.body.data.length).toBeLessThanOrEqual(2);
      expect(response.body.meta.limit).toBe(2);
    });
  });

  describe('GET /api/deals/:id', () => {
    it('should return a deal by id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/api/deals/${createdDealId}`)
        .expect(200);

      expect(response.body.id).toBe(createdDealId);
      expect(response.body).toHaveProperty('title');
      expect(response.body).toHaveProperty('amount');
      expect(response.body).toHaveProperty('status');
      expect(response.body).toHaveProperty('client');
      expect(response.body.client.id).toBe(testClientId);
    });

    it('should return 404 for non-existent deal', async () => {
      const fakeUuid = '550e8400-e29b-41d4-a716-446655440000';
      const response = await request(app.getHttpServer())
        .get(`/api/deals/${fakeUuid}`)
        .expect(404);

      expect(response.body.message).toContain('не знайдено');
    });

    it('should return error for invalid UUID format', async () => {
      const response = await request(app.getHttpServer()).get(
        '/api/deals/invalid-uuid',
      );

      expect([400, 500]).toContain(response.status);
    });
  });

  describe('PATCH /api/deals/:id', () => {
    it('should update deal data', async () => {
      const updateDto = {
        title: 'Updated Deal Title',
        amount: 75000,
        status: DealStatus.IN_PROGRESS,
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/deals/${createdDealId}`)
        .send(updateDto)
        .expect(200);

      expect(response.body.title).toBe(updateDto.title);
      expect(Number(response.body.amount)).toBe(updateDto.amount);
      expect(response.body.status).toBe(updateDto.status);
    });

    it('should return 404 for non-existent deal', async () => {
      const fakeUuid = '550e8400-e29b-41d4-a716-446655440000';
      const updateDto = { title: 'Test' };

      const response = await request(app.getHttpServer())
        .patch(`/api/deals/${fakeUuid}`)
        .send(updateDto)
        .expect(404);

      expect(response.body.message).toContain('не знайдено');
    });

    it('should return 404 when updating with invalid clientId', async () => {
      const fakeClientId = '550e8400-e29b-41d4-a716-446655440000';
      const updateDto = { clientId: fakeClientId };

      const response = await request(app.getHttpServer())
        .patch(`/api/deals/${createdDealId}`)
        .send(updateDto)
        .expect(404);

      expect(response.body.message).toContain('не знайдено');
    });

    it('should allow partial updates', async () => {
      const response = await request(app.getHttpServer())
        .patch(`/api/deals/${createdDealId}`)
        .send({ status: DealStatus.WON })
        .expect(200);

      expect(response.body.status).toBe(DealStatus.WON);
    });
  });

  describe('DELETE /api/deals/:id', () => {
    it('should delete a deal and return 204', async () => {
      const dealToDelete = await request(app.getHttpServer())
        .post('/api/deals')
        .send({
          title: 'Deal To Delete',
          amount: 5000,
          status: DealStatus.NEW,
          clientId: testClientId,
        })
        .expect(201);

      await request(app.getHttpServer())
        .delete(`/api/deals/${dealToDelete.body.id}`)
        .expect(204);

      await request(app.getHttpServer())
        .get(`/api/deals/${dealToDelete.body.id}`)
        .expect(404);
    });

    it('should return 404 when deleting non-existent deal', async () => {
      const fakeUuid = '550e8400-e29b-41d4-a716-446655440000';
      const response = await request(app.getHttpServer())
        .delete(`/api/deals/${fakeUuid}`)
        .expect(404);

      expect(response.body.message).toContain('не знайдено');
    });
  });

  describe('CASCADE DELETE', () => {
    it('should delete all deals when client is deleted (cascade)', async () => {
      const client = await request(app.getHttpServer())
        .post('/api/clients')
        .send({
          name: 'Client for Cascade Test',
          email: `cascade-${Date.now()}@example.com`,
        })
        .expect(201);

      const cascadeClientId = client.body.id;

      const deal1 = await request(app.getHttpServer())
        .post('/api/deals')
        .send({
          title: 'Deal 1 for Cascade',
          amount: 10000,
          status: DealStatus.NEW,
          clientId: cascadeClientId,
        })
        .expect(201);

      const deal2 = await request(app.getHttpServer())
        .post('/api/deals')
        .send({
          title: 'Deal 2 for Cascade',
          amount: 20000,
          status: DealStatus.IN_PROGRESS,
          clientId: cascadeClientId,
        })
        .expect(201);

      await request(app.getHttpServer())
        .get(`/api/deals/${deal1.body.id}`)
        .expect(200);

      await request(app.getHttpServer())
        .get(`/api/deals/${deal2.body.id}`)
        .expect(200);

      await request(app.getHttpServer())
        .delete(`/api/clients/${cascadeClientId}`)
        .expect(204);
      await request(app.getHttpServer())
        .get(`/api/clients/${cascadeClientId}`)
        .expect(404);

      await request(app.getHttpServer())
        .get(`/api/deals/${deal1.body.id}`)
        .expect(404);

      await request(app.getHttpServer())
        .get(`/api/deals/${deal2.body.id}`)
        .expect(404);
    });
  });
});
