import { Test, TestingModule } from '@nestjs/testing';
import { SheltersController } from './shelters.controller';
import { SheltersService } from './shelters.service';
import { CreateShelterDto } from './dto/create-shelter.dto';
import { NotFoundException } from '@nestjs/common';

describe('SheltersController', () => {
  let controller: SheltersController;
  let service: SheltersService;

  const mockSheltersService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  const mockShelter = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    name: 'Test Shelter',
    location: 'Test Location',
    capacity: 50,
    email: 'test@shelter.com',
    phone: '123-456-7890',
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
    pets: [],
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SheltersController],
      providers: [
        {
          provide: SheltersService,
          useValue: mockSheltersService,
        },
      ],
    }).compile();

    controller = module.get<SheltersController>(SheltersController);
    service = module.get<SheltersService>(SheltersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new shelter', async () => {
      const createShelterDto: CreateShelterDto = {
        name: 'Test Shelter',
        location: 'Test Location',
        capacity: 50,
        email: 'test@shelter.com',
      };

      mockSheltersService.create.mockResolvedValue(mockShelter);

      const result = await controller.create(createShelterDto);

      expect(result).toEqual(mockShelter);
      expect(service.create).toHaveBeenCalledWith(createShelterDto);
      expect(service.create).toHaveBeenCalledTimes(1);
    });
  });

  describe('findAll', () => {
    it('should return paginated shelters', async () => {
      const paginationDto = { page: 1, limit: 10 };
      const paginatedResponse = {
        data: [mockShelter],
        meta: {
          total: 1,
          page: 1,
          limit: 10,
          totalPages: 1,
        },
      };

      mockSheltersService.findAll.mockResolvedValue(paginatedResponse);

      const result = await controller.findAll(paginationDto);

      expect(result).toEqual(paginatedResponse);
      expect(service.findAll).toHaveBeenCalledWith(paginationDto);
    });
  });

  describe('findOne', () => {
    it('should return a shelter by id', async () => {
      const id = '123e4567-e89b-12d3-a456-426614174000';
      mockSheltersService.findOne.mockResolvedValue(mockShelter);

      const result = await controller.findOne(id);

      expect(result).toEqual(mockShelter);
      expect(service.findOne).toHaveBeenCalledWith(id);
    });

    it('should throw NotFoundException when shelter does not exist', async () => {
      const id = 'non-existent-id';
      mockSheltersService.findOne.mockRejectedValue(
        new NotFoundException(`Shelter with ID "${id}" not found`),
      );

      await expect(controller.findOne(id)).rejects.toThrow(NotFoundException);
    });
  });
});

