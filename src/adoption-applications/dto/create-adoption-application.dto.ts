import { IsString, IsEmail, IsBoolean, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LivingSituation } from '../../entities/adoption-application.entity';

export class CreateAdoptionApplicationDto {
  @ApiProperty({ description: 'Pet ID to adopt', format: 'uuid' })
  @IsUUID()
  pet_id: string;

  @ApiProperty({ description: 'Applicant full name', example: 'John Doe' })
  @IsString()
  applicant_name: string;

  @ApiProperty({ description: 'Applicant email address', example: 'john@example.com' })
  @IsEmail()
  applicant_email: string;

  @ApiProperty({ description: 'Applicant phone number', example: '(415) 555-0123' })
  @IsString()
  applicant_phone: string;

  @ApiPropertyOptional({
    description: 'Does the applicant have pet experience',
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  has_experience?: boolean;

  @ApiProperty({
    description: 'Living situation of the applicant',
    enum: LivingSituation,
    example: LivingSituation.HOUSE,
  })
  @IsEnum(LivingSituation)
  living_situation: LivingSituation;

  @ApiPropertyOptional({
    description: 'Additional notes about the application',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}

