import { IsString, IsEnum, IsInt, Min, IsOptional, IsUUID, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Species, Gender, AdoptionStatus } from '../../entities/pet.entity';

export class CreatePetDto {
  @ApiProperty({ description: 'Name of the pet', example: 'Max' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Species of the pet', enum: Species, example: Species.DOG })
  @IsEnum(Species)
  species: Species;

  @ApiPropertyOptional({ description: 'Breed of the pet', example: 'Golden Retriever' })
  @IsOptional()
  @IsString()
  breed?: string;

  @ApiProperty({ description: 'Age of the pet in years', example: 3, minimum: 0 })
  @IsInt()
  @Min(0)
  age: number;

  @ApiProperty({ description: 'Gender of the pet', enum: Gender, example: Gender.MALE })
  @IsEnum(Gender)
  gender: Gender;

  @ApiPropertyOptional({
    description: 'Description of the pet',
    example: 'Friendly and energetic dog',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Date when pet was rescued', example: '2024-01-15T00:00:00.000Z' })
  @IsDateString()
  rescue_date: string;

  @ApiProperty({ description: 'Shelter ID where pet is located', format: 'uuid' })
  @IsUUID()
  shelter_id: string;
}

