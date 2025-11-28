import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdoptionApplication, ApplicationStatus } from '../entities/adoption-application.entity';
import { Pet, AdoptionStatus } from '../entities/pet.entity';
import { CreateAdoptionApplicationDto } from './dto/create-adoption-application.dto';
import { ReviewAdoptionApplicationDto } from './dto/review-adoption-application.dto';

@Injectable()
export class AdoptionApplicationsService {
  constructor(
    @InjectRepository(AdoptionApplication)
    private readonly applicationRepository: Repository<AdoptionApplication>,
    @InjectRepository(Pet)
    private readonly petRepository: Repository<Pet>,
  ) {}

  // TODO: Task 2 - Implement create method
  // Requirements:
  // - Find the pet by pet_id from the DTO
  // - Validate pet exists (throw NotFoundException if not)
  // - Validate pet.adoption_status === AdoptionStatus.AVAILABLE
  // - If not available, throw BadRequestException
  // - Create new application with status = ApplicationStatus.PENDING
  // - Save and return the application
  //
  // Hints:
  // - Use this.petRepository.findOne({ where: { id: createDto.pet_id } })
  // - Use this.applicationRepository.create() and .save()
  // - Set application_status to PENDING by default
  //
  // Error Messages:
  // - Pet not found: "Pet with ID \"...\" not found"
  // - Pet not available: "This pet is not available for adoption"
  async create(
    createAdoptionApplicationDto: CreateAdoptionApplicationDto,
  ): Promise<AdoptionApplication> {
    // TODO: Implement application creation logic here

    throw new Error('Method not implemented - TODO for candidate');
  }

  // TODO: Task 2 - Implement review method
  // Requirements:
  // - Find application by ID
  // - Validate application exists (throw NotFoundException)
  // - Validate application.application_status === ApplicationStatus.PENDING
  // - If not pending, throw BadRequestException
  // - Update application_status to reviewDto.status
  // - Set reviewed_at to new Date()
  // - If reviewDto.notes provided, update notes
  // - If status is APPROVED, automatically adopt the pet:
  //   * Update pet.adoption_status to ADOPTED
  //   * Set pet.adoption_date to new Date()
  //   * Save the pet
  // - Save and return the application
  //
  // Business Logic Flow:
  // 1. Find application with pet relation (use relations: ['pet'])
  // 2. Validate application is PENDING
  // 3. Update application fields (status, reviewed_at, notes)
  // 4. If APPROVED, update the pet (access via application.pet)
  // 5. Save both application and pet if needed
  // 6. Return updated application
  //
  // Error Messages:
  // - Application not found: "Adoption application with ID \"...\" not found"
  // - Not pending: "This application has already been reviewed"
  async review(id: string, reviewDto: ReviewAdoptionApplicationDto): Promise<AdoptionApplication> {
    // TODO: Implement review logic here

    throw new Error('Method not implemented - TODO for candidate');
  }
}
