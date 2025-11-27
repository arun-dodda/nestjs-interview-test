import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { SheltersService } from './shelters.service';
import { CreateShelterDto } from './dto/create-shelter.dto';
import { UpdateShelterDto } from './dto/update-shelter.dto';
import { PaginationDto } from '../common/dto/pagination.dto';

@ApiTags('Shelters')
@Controller('shelters')
export class SheltersController {
  constructor(private readonly sheltersService: SheltersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new shelter' })
  @ApiResponse({ status: 201, description: 'Shelter successfully created' })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 409, description: 'Conflict - shelter name already exists' })
  create(@Body() createShelterDto: CreateShelterDto) {
    return this.sheltersService.create(createShelterDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all shelters with pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page' })
  @ApiResponse({ status: 200, description: 'List of shelters' })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.sheltersService.findAll(paginationDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get shelter by ID with pet count' })
  @ApiParam({ name: 'id', description: 'Shelter UUID' })
  @ApiResponse({ status: 200, description: 'Shelter details' })
  @ApiResponse({ status: 404, description: 'Shelter not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.sheltersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a shelter' })
  @ApiParam({ name: 'id', description: 'Shelter UUID' })
  @ApiResponse({ status: 200, description: 'Shelter successfully updated' })
  @ApiResponse({ status: 404, description: 'Shelter not found' })
  @ApiResponse({ status: 409, description: 'Conflict - shelter name already exists' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateShelterDto: UpdateShelterDto,
  ) {
    return this.sheltersService.update(id, updateShelterDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a shelter' })
  @ApiParam({ name: 'id', description: 'Shelter UUID' })
  @ApiResponse({ status: 200, description: 'Shelter successfully deleted' })
  @ApiResponse({ status: 404, description: 'Shelter not found' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.sheltersService.remove(id);
  }

  // TODO: Task 3 - Implement statistics endpoint
  // @Get(':id/stats')
  // @ApiOperation({ summary: 'Get shelter statistics' })
  // @ApiParam({ name: 'id', description: 'Shelter UUID' })
  // @ApiResponse({ status: 200, description: 'Shelter statistics' })
  // @ApiResponse({ status: 404, description: 'Shelter not found' })
  // async getStats(@Param('id', ParseUUIDPipe) id: string) {
  //   // TODO: Implement this endpoint (Task 3 for the candidate)
  //   // Return:
  //   // {
  //   //   total_pets: number,
  //   //   available_pets: number,
  //   //   adopted_pets: number,
  //   //   pending_adoptions: number,
  //   //   capacity_remaining: number,
  //   //   species_breakdown: { DOG: 5, CAT: 3, ... }
  //   // }
  // }
}

