import { Species, Gender, AdoptionStatus } from '../../entities/pet.entity';
import { ApplicationStatus, LivingSituation } from '../../entities/adoption-application.entity';

/**
 * Test data factory functions
 * Use these to create mock data in your tests
 */

export const mockShelter = (overrides?: any) => ({
  id: '123e4567-e89b-12d3-a456-426614174000',
  name: 'Test Shelter',
  location: '123 Test St',
  capacity: 50,
  email: 'test@shelter.com',
  phone: '123-456-7890',
  is_active: true,
  created_at: new Date(),
  updated_at: new Date(),
  pets: [],
  ...overrides,
});

export const mockPet = (overrides?: any) => ({
  id: '223e4567-e89b-12d3-a456-426614174000',
  name: 'Test Pet',
  species: Species.DOG,
  breed: 'Test Breed',
  age: 3,
  gender: Gender.MALE,
  description: 'Test description',
  adoption_status: AdoptionStatus.AVAILABLE,
  rescue_date: new Date(),
  adoption_date: null,
  shelter_id: '123e4567-e89b-12d3-a456-426614174000',
  created_at: new Date(),
  updated_at: new Date(),
  shelter: null,
  applications: [],
  ...overrides,
});

export const mockAdoptionApplication = (overrides?: any) => ({
  id: '323e4567-e89b-12d3-a456-426614174000',
  pet_id: '223e4567-e89b-12d3-a456-426614174000',
  applicant_name: 'John Doe',
  applicant_email: 'john@example.com',
  applicant_phone: '123-456-7890',
  has_experience: true,
  living_situation: LivingSituation.HOUSE,
  application_status: ApplicationStatus.PENDING,
  notes: 'Test notes',
  applied_at: new Date(),
  reviewed_at: null,
  pet: null,
  ...overrides,
});

export const mockPaginatedResponse = (data: any[], total = 10) => ({
  data,
  meta: {
    total,
    page: 1,
    limit: 10,
    totalPages: Math.ceil(total / 10),
  },
});

