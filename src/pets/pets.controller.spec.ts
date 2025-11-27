import { Test, TestingModule } from '@nestjs/testing';
import { PetsController } from './pets.controller';
import { PetsService } from './pets.service';

describe('PetsController', () => {
  let controller: PetsController;
  let service: PetsService;

  const mockPetsService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    adoptPet: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PetsController],
      providers: [
        {
          provide: PetsService,
          useValue: mockPetsService,
        },
      ],
    }).compile();

    controller = module.get<PetsController>(PetsController);
    service = module.get<PetsService>(PetsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // TODO: Add tests for your implemented methods
  // Example:
  // describe('findAll', () => {
  //   it('should return paginated pets', async () => {
  //     // Your test here
  //   });
  // });
});

