import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ApplicationStatus } from '../../entities/adoption-application.entity';

export class ReviewAdoptionApplicationDto {
  @ApiProperty({
    description: 'New status for the application',
    enum: [ApplicationStatus.APPROVED, ApplicationStatus.REJECTED],
    example: ApplicationStatus.APPROVED,
  })
  @IsEnum([ApplicationStatus.APPROVED, ApplicationStatus.REJECTED])
  status: ApplicationStatus.APPROVED | ApplicationStatus.REJECTED;

  @ApiPropertyOptional({
    description: 'Review notes or reason for decision',
    example: 'Applicant has great experience with dogs',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}

