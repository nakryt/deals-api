import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  // Дозволяємо CORS для фронтенду
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Налаштування для роботи за проксі (Railway)
  const server = app.getHttpAdapter().getInstance();
  server.set('trust proxy', 1);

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

  const config = new DocumentBuilder()
    .setTitle('CRM System API')
    .setDescription(
      'REST API для системи управління взаємовідносинами з клієнтами (CRM).',
    )
    .setVersion('1.0')
    .addTag(
      'clients',
      'Операції з клієнтами - створення, перегляд, редагування, видалення',
    )
    .addTag(
      'deals',
      'Операції з угодами - створення, перегляд, редагування, видалення, фільтрація',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
};
bootstrap();
