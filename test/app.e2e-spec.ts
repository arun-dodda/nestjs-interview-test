import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter';
import { ResponseInterceptor } from '../src/common/interceptors/response.interceptor';

describe('Pet Rescue API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    // Apply same configuration as main.ts
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    );
    app.useGlobalFilters(new HttpExceptionFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Health Check', () => {
    it('/ (GET) - should return 404 for root', () => {
      return request(app.getHttpServer()).get('/').expect(404);
    });

    it('/api (GET) - should return 404', () => {
      return request(app.getHttpServer()).get('/api').expect(404);
    });
  });

  describe('Shelters API', () => {
    it('/api/shelters (GET) - should return paginated shelters', () => {
      return request(app.getHttpServer())
        .get('/api/shelters')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('success', true);
          expect(res.body).toHaveProperty('data');
          expect(res.body.data).toHaveProperty('data');
          expect(res.body.data).toHaveProperty('meta');
          expect(Array.isArray(res.body.data.data)).toBe(true);
        });
    });

    it('/api/shelters/:id (GET) - should return 400 for invalid UUID', () => {
      return request(app.getHttpServer())
        .get('/api/shelters/invalid-uuid')
        .expect(400);
    });

    it('/api/shelters (POST) - should validate required fields', () => {
      return request(app.getHttpServer())
        .post('/api/shelters')
        .send({})
        .expect(400)
        .expect((res) => {
          expect(res.body).toHaveProperty('success', false);
          expect(res.body).toHaveProperty('message');
        });
    });
  });

  describe('Pets API', () => {
    it('/api/pets (GET) - should return paginated pets', () => {
      return request(app.getHttpServer())
        .get('/api/pets')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('success', true);
          expect(res.body).toHaveProperty('data');
        });
    });

    it('/api/pets?species=DOG (GET) - should filter by species', () => {
      return request(app.getHttpServer())
        .get('/api/pets?species=DOG')
        .expect(200);
    });
  });

  describe('Adoption Applications API', () => {
    it('/api/adoption-applications (POST) - should validate required fields', () => {
      return request(app.getHttpServer())
        .post('/api/adoption-applications')
        .send({})
        .expect(400);
    });
  });
});

