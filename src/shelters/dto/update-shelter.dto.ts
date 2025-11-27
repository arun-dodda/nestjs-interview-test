import { PartialType } from '@nestjs/swagger';
import { CreateShelterDto } from './create-shelter.dto';

/**
 * DTO for updating a shelter
 * All fields from CreateShelterDto are optional using PartialType
 */
export class UpdateShelterDto extends PartialType(CreateShelterDto) {}

