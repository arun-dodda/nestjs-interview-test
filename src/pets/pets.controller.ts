import { Controller, Get, Param, Query, Patch, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { PetsService } from './pets.service';
import { FilterPetsDto } from './dto/filter-pets.dto';

@ApiTags('Pets')
@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  // TODO: Task 1 - Implement GET /pets with filtering
  // Requirements:
  // - Use FilterPetsDto to accept query parameters (species, adoption_status, shelter_id)
  // - Include pagination (page and limit from FilterPetsDto which extends PaginationDto)
  // - Return paginated response using the helper function from common utilities
  // - Add proper Swagger decorators (@ApiOperation, @ApiResponse, @ApiQuery)
  //
  // Example response:
  // {
  //   data: [{ id: '...', name: 'Max', species: 'DOG', ... }],
  //   meta: { total: 10, page: 1, limit: 10, totalPages: 1 }
  // }
  @Get()
  @ApiOperation({ summary: 'Get all pets with filtering and pagination' })
  @ApiResponse({ status: 200, description: 'List of pets' })
  findAll(@Query() filterPetsDto: FilterPetsDto) {
    // TODO: Call petsService.findAll with filterPetsDto
    return this.petsService.findAll(filterPetsDto);
  }

  // TODO: Task 1 - Implement GET /pets/:id
  // Requirements:
  // - Return a single pet by ID
  // - Include shelter details (use relations in the service)
  // - Throw NotFoundException if pet doesn't exist (handle in service)
  // - Use ParseUUIDPipe to validate the ID format
  // - Add proper Swagger decorators
  //
  // Example response:
  // {
  //   id: '...',
  //   name: 'Max',
  //   species: 'DOG',
  //   shelter: { id: '...', name: 'Happy Paws', ... }
  // }
  @Get(':id')
  @ApiOperation({ summary: 'Get pet by ID with shelter details' })
  @ApiParam({ name: 'id', description: 'Pet UUID' })
  @ApiResponse({ status: 200, description: 'Pet details' })
  @ApiResponse({ status: 404, description: 'Pet not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    // TODO: Call petsService.findOne with id
    return this.petsService.findOne(id);
  }

  // TODO: Task 1 - Implement PATCH /pets/:id/adopt
  // Requirements:
  // - Update pet's adoption_status to ADOPTED
  // - Set adoption_date to current timestamp
  // - Validate that pet is AVAILABLE before adopting
  // - Return BadRequestException if pet is already ADOPTED or PENDING
  // - Add proper Swagger decorators
  //
  // Business Logic:
  // 1. Check if pet exists
  // 2. Check if pet.adoption_status === 'AVAILABLE'
  // 3. If not available, throw BadRequestException with clear message
  // 4. Update adoption_status to 'ADOPTED' and set adoption_date
  // 5. Save and return the updated pet
  @Patch(':id/adopt')
  @ApiOperation({ summary: 'Mark a pet as adopted' })
  @ApiParam({ name: 'id', description: 'Pet UUID' })
  @ApiResponse({ status: 200, description: 'Pet successfully adopted' })
  @ApiResponse({ status: 400, description: 'Pet is not available for adoption' })
  @ApiResponse({ status: 404, description: 'Pet not found' })
  adoptPet(@Param('id', ParseUUIDPipe) id: string) {
    // TODO: Call petsService.adoptPet with id
    return this.petsService.adoptPet(id);
  }
}

