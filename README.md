# CRM System - Backend API

> NestJS REST API для системи управління клієнтами та угодами

[![Tests](https://img.shields.io/badge/tests-39%2F39%20passing-brightgreen)](TEST_RESULTS.md)
[![NestJS](https://img.shields.io/badge/NestJS-11-red)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue)](https://www.postgresql.org/)

---

## 📋 Зміст

- [Огляд](#-огляд)
- [Технології](#-технології)
- [Встановлення](#-встановлення)
- [Конфігурація](#-конфігурація)
- [Запуск](#-запуск)
- [API Endpoints](#-api-endpoints)
- [Тестування](#-тестування)
- [Структура](#-структура)
- [Database Schema](#-database-schema)

---

## 🎯 Огляд

REST API для CRM системи з повною підтримкою CRUD операцій для клієнтів та угод.

### Основні можливості

- ✅ **RESTful API** з чіткою структурою endpoints
- ✅ **TypeORM** для роботи з PostgreSQL
- ✅ **Автоматична валідація** запитів через class-validator
- ✅ **Swagger документація** з інтерактивним UI
- ✅ **E2E тести** - 39 автоматизованих тестів
- ✅ **Глобальна обробка помилок** через exception filters
- ✅ **CORS** налаштований для frontend
- ✅ **Каскадне видалення** для пов'язаних сутностей

---

## 🛠 Технології

- **Runtime**: Node.js 22+
- **Framework**: NestJS 11
- **Language**: TypeScript 5
- **Database**: PostgreSQL 14+
- **ORM**: TypeORM 0.3
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest, Supertest
- **Utilities**: uuid, pg

---

## 📦 Встановлення

### Вимоги

- Node.js 18+ (рекомендовано 22+)
- PostgreSQL 14+
- npm або yarn

### Кроки встановлення

```bash
# 1. Клонувати репозиторій
cd backend

# 2. Встановити залежності
npm install

# 3. Налаштувати environment variables
cp .env.example .env
# Відредагувати .env з вашими даними

# 4. Створити базу даних PostgreSQL
createdb crm_db

# 5. Запустити в development mode
npm run dev
```

---

## ⚙️ Конфігурація

### Environment Variables

Створіть файл `.env` на основі `.env.example`:

```env
# Application
NODE_ENV=development
PORT=8000

# PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=crm_user
DB_PASSWORD=your_password
DB_DATABASE=crm_db

# JWT (опціонально)
JWT_SECRET=your-secret-key
JWT_EXPIRATION=1d

# CORS
CORS_ORIGIN=http://localhost:3001
```

### Database Setup

```bash
# Підключитися до PostgreSQL
psql postgres

# Створити користувача
CREATE USER crm_user WITH PASSWORD 'your_password';

# Створити базу даних
CREATE DATABASE crm_db OWNER crm_user;

# Надати права
GRANT ALL PRIVILEGES ON DATABASE crm_db TO crm_user;

# Вийти
\q
```

### TypeORM Configuration

Конфігурація знаходиться в `src/config/database.config.ts`:

- **synchronize**: `true` в development (авто-створення таблиць)
- **synchronize**: `false` в production (використовувати міграції)
- **logging**: `true` в development (логи SQL запитів)

---

## 🚀 Запуск

### Development

```bash
# Запустити з hot-reload
npm run dev

# Запустити з дебагером
npm run start:debug
```

**Сервер запущений на:** http://localhost:8000

**Swagger UI:** http://localhost:8000/api

### Production

```bash
# Build
npm run build

# Запустити production сервер
npm run start:prod
```

### Інші команди

```bash
# Linting
npm run lint

# Форматування коду
npm run format

# Тести (unit)
npm run test

# E2E тести
npm run test:e2e

# Покриття тестами
npm run test:cov
```

---

## 📚 API Endpoints

### Clients

| Method | Endpoint | Description | Body | Response |
|--------|----------|-------------|------|----------|
| `GET` | `/api/clients` | Отримати список клієнтів | - | `PaginatedResponse<Client>` |
| `GET` | `/api/clients/:id` | Отримати клієнта за ID | - | `Client` (з угодами) |
| `POST` | `/api/clients` | Створити клієнта | `CreateClientDto` | `Client` |
| `PATCH` | `/api/clients/:id` | Оновити клієнта | `UpdateClientDto` | `Client` |
| `DELETE` | `/api/clients/:id` | Видалити клієнта | - | `204 No Content` |

### Deals

| Method | Endpoint | Description | Body | Response |
|--------|----------|-------------|------|----------|
| `GET` | `/api/deals` | Отримати список угод | - | `PaginatedResponse<Deal>` |
| `GET` | `/api/deals/:id` | Отримати угоду за ID | - | `Deal` (з клієнтом) |
| `POST` | `/api/deals` | Створити угоду | `CreateDealDto` | `Deal` |
| `PATCH` | `/api/deals/:id` | Оновити угоду | `UpdateDealDto` | `Deal` |
| `DELETE` | `/api/deals/:id` | Видалити угоду | - | `204 No Content` |

### Query Parameters

#### GET /api/clients
```
?page=1          # Номер сторінки (default: 1)
&limit=10        # Кількість на сторінці (default: 10)
```

#### GET /api/deals
```
?page=1          # Номер сторінки
&limit=10        # Кількість на сторінці
&status=NEW      # Фільтр за статусом (NEW, IN_PROGRESS, WON, LOST)
&clientId=uuid   # Фільтр за клієнтом
```

---

## 📝 DTOs і Validation

### CreateClientDto

```typescript
{
  name: string;        // Required, min 2 chars
  email: string;       // Required, valid email, unique
  phone?: string;      // Optional, phone format
}
```

### UpdateClientDto

```typescript
{
  name?: string;       // Optional
  email?: string;      // Optional, unique
  phone?: string;      // Optional
}
```

### CreateDealDto

```typescript
{
  title: string;       // Required, min 3 chars
  amount: number;      // Required, positive number
  status: DealStatus;  // Required, enum
  clientId: string;    // Required, valid UUID
}
```

### UpdateDealDto

```typescript
{
  title?: string;
  amount?: number;
  status?: DealStatus;
  clientId?: string;
}
```

### DealStatus Enum

```typescript
enum DealStatus {
  NEW = 'NEW',
  IN_PROGRESS = 'IN_PROGRESS',
  WON = 'WON',
  LOST = 'LOST',
}
```

---

## 🧪 Тестування

### Запуск тестів

```bash
# Unit тести
npm run test

# E2E тести
npm run test:e2e

# Specific test file
npm run test:e2e -- clients.e2e-spec.ts

# З покриттям
npm run test:cov

# Watch mode
npm run test:watch
```

### Результати тестів

**Статус:** ✅ **39/39 тестів проходять**

| Test Suite | Tests | Status |
|------------|-------|--------|
| Clients E2E | 18 | ✅ Passing |
| Deals E2E | 20 | ✅ Passing |
| App E2E | 1 | ✅ Passing |

Детальний звіт: [TEST_RESULTS.md](TEST_RESULTS.md)

### Покриття тестами

- ✅ CRUD операції (Create, Read, Update, Delete)
- ✅ Валідація даних (email, required fields, etc.)
- ✅ Pagination
- ✅ Фільтрація
- ✅ Помилки (404, 409, 400)
- ✅ Каскадне видалення

---

## 📁 Структура проекту

```
backend/
├── src/
│   ├── common/                 # Спільні утиліти
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   └── pipes/
│   │       └── validation.pipe.ts
│   │
│   ├── config/                 # Конфігурація
│   │   └── database.config.ts
│   │
│   ├── modules/               # Feature modules
│   │   ├── clients/
│   │   │   ├── dto/                  # Data Transfer Objects
│   │   │   │   ├── create-client.dto.ts
│   │   │   │   ├── update-client.dto.ts
│   │   │   │   └── client-query.dto.ts
│   │   │   ├── entities/             # TypeORM Entities
│   │   │   │   └── client.entity.ts
│   │   │   ├── clients.controller.ts # HTTP Controller
│   │   │   ├── clients.service.ts    # Business Logic
│   │   │   └── clients.module.ts     # Module Definition
│   │   │
│   │   └── deals/
│   │       ├── dto/
│   │       ├── entities/
│   │       ├── deals.controller.ts
│   │       ├── deals.service.ts
│   │       └── deals.module.ts
│   │
│   ├── app.module.ts          # Root module
│   ├── app.controller.ts
│   ├── app.service.ts
│   └── main.ts                # Entry point
│
├── test/                      # E2E тести
│   ├── clients.e2e-spec.ts
│   ├── deals.e2e-spec.ts
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
│
├── .env.example
├── nest-cli.json
├── package.json
├── tsconfig.json
├── README.md
└── TEST_RESULTS.md
```

---

## 💾 Database Schema

### Entities

#### Client Entity

```typescript
@Entity('clients')
class Client {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Deal, deal => deal.client, { cascade: true })
  deals: Deal[];
}
```

#### Deal Entity

```typescript
@Entity('deals')
class Deal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'enum', enum: DealStatus })
  status: DealStatus;

  @Column({ type: 'uuid' })
  clientId: string;

  @ManyToOne(() => Client, client => client.deals, { onDelete: 'CASCADE' })
  client: Client;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

### Relationships

- **Client → Deals**: `OneToMany` з `cascade: true`
- **Deal → Client**: `ManyToOne` з `onDelete: 'CASCADE'`

**Важливо:** Видалення клієнта автоматично видаляє всі пов'язані угоди.

---

## 🔧 Architecture

### Module Pattern

Кожен feature module має:
1. **Entity** - TypeORM сутність (database model)
2. **DTOs** - Data Transfer Objects для валідації
3. **Service** - Business logic
4. **Controller** - HTTP endpoints
5. **Module** - NestJS module definition

### Global Configuration

У `main.ts` налаштовані:
- Global prefix: `/api`
- CORS: enabled
- Global validation pipe
- Global exception filter
- Swagger documentation

---

## 📖 API Documentation

### Swagger UI

Інтерактивна документація доступна на:
**http://localhost:8000/api**

Features:
- Всі endpoints з описом
- Request/Response schemas
- Можливість тестувати API прямо з браузера
- Приклади запитів
- Описи валідації

### Swagger JSON

Raw OpenAPI spec:
**http://localhost:8000/api-json**

---

## 🚨 Error Handling

### HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Успішний GET, PATCH |
| 201 | Created | Успішний POST |
| 204 | No Content | Успішний DELETE |
| 400 | Bad Request | Невалідні дані |
| 404 | Not Found | Сутність не знайдена |
| 409 | Conflict | Duplicate email |
| 500 | Internal Error | Server error |

### Error Response Format

```json
{
  "statusCode": 404,
  "timestamp": "2025-11-26T10:00:00.000Z",
  "path": "/api/clients/invalid-uuid",
  "method": "GET",
  "message": "Клієнта з ID invalid-uuid не знайдено"
}
```

---

## 🔐 Security

### Implemented
- ✅ Input validation через DTOs
- ✅ SQL injection protection (TypeORM)
- ✅ CORS configuration
- ✅ Environment variables для secrets

### To Implement
- ⏳ JWT authentication
- ⏳ Rate limiting
- ⏳ Helmet (security headers)
- ⏳ Role-based access control

---

## 🚀 Deployment

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Set `synchronize: false` in TypeORM
- [ ] Use migrations instead of synchronize
- [ ] Set strong `JWT_SECRET`
- [ ] Configure production database
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set up logging
- [ ] Configure monitoring

### Build

```bash
npm run build
```

Output: `dist/` folder

### Run Production

```bash
npm run start:prod
```

---

## 🐛 Troubleshooting

### Database Connection Error

```bash
# Перевірити чи працює PostgreSQL
sudo systemctl status postgresql

# Перевірити підключення
psql -h localhost -U crm_user -d crm_db

# Перевірити .env файл
cat .env | grep DB_
```

### Port Already in Use

```bash
# Знайти процес на порті 8000
lsof -ti:8000

# Завершити процес
lsof -ti:8000 | xargs kill -9
```

### TypeORM Errors

```bash
# Видалити всі таблиці і пересинхронізувати (DEVELOPMENT ONLY!)
# Встановіть synchronize: true в database.config.ts
# Рестартуйте сервер
```

---

## 📚 Додаткова інформація

### NestJS Docs
- https://docs.nestjs.com/
- https://docs.nestjs.com/techniques/database

### TypeORM Docs
- https://typeorm.io/
- https://typeorm.io/entities

### Swagger Docs
- https://swagger.io/docs/

---

## ✅ Чеклист розробника

- [ ] Встановлено Node.js 18+
- [ ] Встановлено PostgreSQL
- [ ] Створено .env файл
- [ ] Створено базу даних
- [ ] Запущено `npm install`
- [ ] Сервер запущений на :8000
- [ ] Swagger доступний на /api
- [ ] Всі тести проходять (npm run test:e2e)
- [ ] Frontend може підключитися до API

---

**Created with ❤️ using NestJS**

[← Back to Main README](../README.md)
