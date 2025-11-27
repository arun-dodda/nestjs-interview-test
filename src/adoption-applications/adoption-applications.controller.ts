import { Controller, Post, Body, Patch, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { AdoptionApplicationsService } from './adoption-applications.service';
import { CreateAdoptionApplicationDto } from './dto/create-adoption-application.dto';
import { ReviewAdoptionApplicationDto } from './dto/review-adoption-application.dto';

@ApiTags('Adoption Applications')
@Controller('adoption-applications')
export class AdoptionApplicationsController {
  constructor(
    private readonly adoptionApplicationsService: AdoptionApplicationsService,
  ) {}

  // TODO: Task 2 - Implement POST /adoption-applications
  // Requirements:
  // - Accept CreateAdoptionApplicationDto in request body
  // - Validate that the pet exists (call pet repository or service)
  // - Validate that the pet is AVAILABLE (not PENDING or ADOPTED)
  // - Create application with application_status = PENDING
  // - Return the created application
  // - Add proper Swagger decorators
  //
  // Error Handling:
  // - Throw NotFoundException if pet doesn't exist
  // - Throw BadRequestException if pet is not available
  //
  // Example request body:
  // {
  //   pet_id: 'uuid',
  //   applicant_name: 'John Doe',
  //   applicant_email: 'john@example.com',
  //   applicant_phone: '(415) 555-0123',
  //   has_experience: true,
  //   living_situation: 'HOUSE',
  //   notes: 'I love dogs!'
  // }
  @Post()
  @ApiOperation({ summary: 'Submit an adoption application' })
  @ApiResponse({ status: 201, description: 'Application successfully created' })
  @ApiResponse({ status: 400, description: 'Pet is not available for adoption' })
  @ApiResponse({ status: 404, description: 'Pet not found' })
  create(@Body() createAdoptionApplicationDto: CreateAdoptionApplicationDto) {
    // TODO: Call adoptionApplicationsService.create with createAdoptionApplicationDto
    return this.adoptionApplicationsService.create(createAdoptionApplicationDto);
  }

  // TODO: Task 2 - Implement PATCH /adoption-applications/:id/review
  // Requirements:
  // - Accept ReviewAdoptionApplicationDto (status: APPROVED or REJECTED, notes?)
  // - Find the application by ID
  // - Validate that application_status is still PENDING
  // - Update application_status to new status
  // - Set reviewed_at to current timestamp
  // - If status is APPROVED, automatically adopt the pet:
  //   * Update pet's adoption_status to ADOPTED
  //   * Set pet's adoption_date to current timestamp
  //   * You'll need to inject PetsService or Pet repository
  // - Return the updated application
  // - Add proper Swagger decorators
  //
  // Business Logic Flow:
  // 1. Find application (throw NotFoundException if not found)
  // 2. Check if application.application_status === PENDING
  // 3. If not pending, throw BadRequestException
  // 4. Update application status and reviewed_at
  // 5. If APPROVED, update the pet (call adoptPet or update manually)
  // 6. Save and return application
  //
  // Error Messages:
  // - If not PENDING: "This application has already been reviewed"
  // - If pet not found: "Associated pet not found"
  @Patch(':id/review')
  @ApiOperation({ summary: 'Review an adoption application (approve or reject)' })
  @ApiParam({ name: 'id', description: 'Application UUID' })
  @ApiResponse({ status: 200, description: 'Application successfully reviewed' })
  @ApiResponse({ status: 400, description: 'Application has already been reviewed' })
  @ApiResponse({ status: 404, description: 'Application not found' })
  review(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() reviewDto: ReviewAdoptionApplicationDto,
  ) {
    // TODO: Call adoptionApplicationsService.review with id and reviewDto
    return this.adoptionApplicationsService.review(id, reviewDto);
  }
}

