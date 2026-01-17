import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter';

describe('Clients (e2e)', () => {
  let app: INestApplication;
  let createdClientId: string;
  let testEmail: string;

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

    testEmail = `test-${Date.now()}@example.com`;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /api/clients', () => {
    it('should create a client with valid data (201)', async () => {
      const createClientDto = {
        name: 'Test Client',
        email: testEmail,
        phone: '+380971234567',
      };

      const response = await request(app.getHttpServer())
        .post('/api/clients')
        .send(createClientDto)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(createClientDto.name);
      expect(response.body.email).toBe(createClientDto.email);
      expect(response.body.phone).toBe(createClientDto.phone);
      expect(response.body).toHaveProperty('createdAt');
      expect(response.body).toHaveProperty('updatedAt');

      createdClientId = response.body.id;
    });

    it('should reject duplicate email (409)', async () => {
      const createClientDto = {
        name: 'Another Client',
        email: testEmail,
        phone: '+380971234568',
      };

      const response = await request(app.getHttpServer())
        .post('/api/clients')
        .send(createClientDto)
        .expect(409);

      expect(response.body.message).toContain('Email вже використовується');
    });

    it('should reject invalid email format (400)', async () => {
      const createClientDto = {
        name: 'Invalid Email Client',
        email: 'not-an-email',
        phone: '+380971234569',
      };

      const response = await request(app.getHttpServer())
        .post('/api/clients')
        .send(createClientDto)
        .expect(400);

      expect(response.body).toHaveProperty('message');
      expect(Array.isArray(response.body.message)).toBe(true);
    });

    it('should reject missing required fields (400)', async () => {
      const createClientDto = {
        name: 'Test',
      };

      await request(app.getHttpServer())
        .post('/api/clients')
        .send(createClientDto)
        .expect(400);
    });

    it('should create client without phone (optional field)', async () => {
      const createClientDto = {
        name: 'Client Without Phone',
        email: `nophone-${Date.now()}@example.com`,
      };

      const response = await request(app.getHttpServer())
        .post('/api/clients')
        .send(createClientDto)
        .expect(201);

      expect(response.body.phone).toBeNull();
    });
  });

  describe('GET /api/clients', () => {
    it('should return paginated list of clients', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/clients')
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

    it('should respect pagination parameters', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/clients')
        .query({ page: 1, limit: 2 })
        .expect(200);

      expect(response.body.data.length).toBeLessThanOrEqual(2);
      expect(response.body.meta.limit).toBe(2);
    });

    it('should work without pagination parameters (defaults)', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/clients')
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('meta');
    });
  });

  describe('GET /api/clients/:id', () => {
    it('should return a client by id', async () => {
      const response = await request(app.getHttpServer())
        .get(`/api/clients/${createdClientId}`)
        .expect(200);

      expect(response.body.id).toBe(createdClientId);
      expect(response.body).toHaveProperty('name');
      expect(response.body).toHaveProperty('email');
      expect(response.body).toHaveProperty('deals');
      expect(Array.isArray(response.body.deals)).toBe(true);
    });

    it('should return 404 for non-existent client', async () => {
      const fakeUuid = '550e8400-e29b-41d4-a716-446655440000';
      const response = await request(app.getHttpServer())
        .get(`/api/clients/${fakeUuid}`)
        .expect(404);

      expect(response.body.message).toContain('не знайдено');
    });

    it('should return error for invalid UUID format', async () => {
      const response = await request(app.getHttpServer()).get(
        '/api/clients/invalid-uuid',
      );

      expect([400, 500]).toContain(response.status);
    });
  });

  describe('PATCH /api/clients/:id', () => {
    it('should update client data', async () => {
      const updateDto = {
        name: 'Updated Client Name',
        phone: '+380971111111',
      };

      const response = await request(app.getHttpServer())
        .patch(`/api/clients/${createdClientId}`)
        .send(updateDto)
        .expect(200);

      expect(response.body.name).toBe(updateDto.name);
      expect(response.body.phone).toBe(updateDto.phone);
      expect(response.body.email).toBe(testEmail);
    });

    it('should return 404 for non-existent client', async () => {
      const fakeUuid = '550e8400-e29b-41d4-a716-446655440000';
      const updateDto = { name: 'Test' };

      const response = await request(app.getHttpServer())
        .patch(`/api/clients/${fakeUuid}`)
        .send(updateDto)
        .expect(404);

      expect(response.body.message).toContain('не знайдено');
    });

    it('should reject duplicate email on update (409)', async () => {
      const anotherClient = await request(app.getHttpServer())
        .post('/api/clients')
        .send({
          name: 'Another Client',
          email: `another-${Date.now()}@example.com`,
        })
        .expect(201);

      const response = await request(app.getHttpServer())
        .patch(`/api/clients/${createdClientId}`)
        .send({ email: anotherClient.body.email })
        .expect(409);

      expect(response.body.message).toContain('Email вже використовується');
    });

    it('should allow partial updates', async () => {
      const response = await request(app.getHttpServer())
        .patch(`/api/clients/${createdClientId}`)
        .send({ name: 'Partially Updated' })
        .expect(200);

      expect(response.body.name).toBe('Partially Updated');
    });
  });

  describe('DELETE /api/clients/:id', () => {
    it('should delete a client and return 204', async () => {
      const clientToDelete = await request(app.getHttpServer())
        .post('/api/clients')
        .send({
          name: 'Client To Delete',
          email: `delete-${Date.now()}@example.com`,
        })
        .expect(201);

      await request(app.getHttpServer())
        .delete(`/api/clients/${clientToDelete.body.id}`)
        .expect(204);

      await request(app.getHttpServer())
        .get(`/api/clients/${clientToDelete.body.id}`)
        .expect(404);
    });

    it('should return 404 when deleting non-existent client', async () => {
      const fakeUuid = '550e8400-e29b-41d4-a716-446655440000';
      const response = await request(app.getHttpServer())
        .delete(`/api/clients/${fakeUuid}`)
        .expect(404);

      expect(response.body.message).toContain('не знайдено');
    });
  });
});
