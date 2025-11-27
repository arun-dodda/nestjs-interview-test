import { IsOptional, IsEnum, IsUUID } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Species, AdoptionStatus } from '../../entities/pet.entity';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class FilterPetsDto extends PaginationDto {
  @ApiPropertyOptional({
    description: 'Filter by species',
    enum: Species,
    example: Species.DOG,
  })
  @IsOptional()
  @IsEnum(Species)
  species?: Species;

  @ApiPropertyOptional({
    description: 'Filter by adoption status',
    enum: AdoptionStatus,
    example: AdoptionStatus.AVAILABLE,
  })
  @IsOptional()
  @IsEnum(AdoptionStatus)
  adoption_status?: AdoptionStatus;

  @ApiPropertyOptional({
    description: 'Filter by shelter ID',
    format: 'uuid',
  })
  @IsOptional()
  @IsUUID()
  shelter_id?: string;
}

