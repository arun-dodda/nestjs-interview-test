import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shelter } from '../entities/shelter.entity';
import { CreateShelterDto } from './dto/create-shelter.dto';
import { UpdateShelterDto } from './dto/update-shelter.dto';
import { PaginationDto, PaginatedResponse } from '../common/dto/pagination.dto';
import { createPaginatedResponse, getSkipValue } from '../common/helpers/pagination.helper';

@Injectable()
export class SheltersService {
  constructor(
    @InjectRepository(Shelter)
    private readonly shelterRepository: Repository<Shelter>,
  ) {}

  /**
   * Create a new shelter
   */
  async create(createShelterDto: CreateShelterDto): Promise<Shelter> {
    // Check if shelter with same name already exists
    const existingShelter = await this.shelterRepository.findOne({
      where: { name: createShelterDto.name },
    });

    if (existingShelter) {
      throw new ConflictException(`Shelter with name "${createShelterDto.name}" already exists`);
    }

    const shelter = this.shelterRepository.create(createShelterDto);
    return await this.shelterRepository.save(shelter);
  }

  /**
   * Get all shelters with pagination
   */
  async findAll(paginationDto: PaginationDto): Promise<PaginatedResponse<Shelter>> {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = getSkipValue(page, limit);

    const [shelters, total] = await this.shelterRepository.findAndCount({
      skip,
      take: limit,
      order: {
        created_at: 'DESC',
      },
    });

    return createPaginatedResponse(shelters, total, page, limit);
  }

  /**
   * Get a single shelter by ID with pet count
   */
  async findOne(id: string): Promise<Shelter> {
    const shelter = await this.shelterRepository.findOne({
      where: { id },
      relations: ['pets'],
    });

    if (!shelter) {
      throw new NotFoundException(`Shelter with ID "${id}" not found`);
    }

    return shelter;
  }

  /**
   * Update a shelter
   */
  async update(id: string, updateShelterDto: UpdateShelterDto): Promise<Shelter> {
    const shelter = await this.findOne(id);

    // Check for name conflict if name is being updated
    if (updateShelterDto.name && updateShelterDto.name !== shelter.name) {
      const existingShelter = await this.shelterRepository.findOne({
        where: { name: updateShelterDto.name },
      });

      if (existingShelter) {
        throw new ConflictException(`Shelter with name "${updateShelterDto.name}" already exists`);
      }
    }

    Object.assign(shelter, updateShelterDto);
    return await this.shelterRepository.save(shelter);
  }

  /**
   * Delete a shelter
   */
  async remove(id: string): Promise<void> {
    const shelter = await this.findOne(id);
    await this.shelterRepository.remove(shelter);
  }
}

