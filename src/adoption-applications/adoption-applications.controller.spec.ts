import { Test, TestingModule } from '@nestjs/testing';
import { AdoptionApplicationsController } from './adoption-applications.controller';
import { AdoptionApplicationsService } from './adoption-applications.service';

describe('AdoptionApplicationsController', () => {
  let controller: AdoptionApplicationsController;
  let service: AdoptionApplicationsService;

  const mockAdoptionApplicationsService = {
    create: jest.fn(),
    review: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AdoptionApplicationsController],
      providers: [
        {
          provide: AdoptionApplicationsService,
          useValue: mockAdoptionApplicationsService,
        },
      ],
    }).compile();

    controller = module.get<AdoptionApplicationsController>(AdoptionApplicationsController);
    service = module.get<AdoptionApplicationsService>(AdoptionApplicationsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // TODO: Add tests for your implemented methods
  // Example:
  // describe('create', () => {
  //   it('should create an adoption application', async () => {
  //     // Your test here
  //   });
  // });
});

