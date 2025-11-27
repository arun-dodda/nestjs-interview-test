import { IsString, IsEmail, IsInt, Min, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateShelterDto {
  @ApiProperty({
    description: 'Name of the shelter',
    example: 'Happy Paws Rescue Center',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Physical location of the shelter',
    example: '123 Main Street, San Francisco, CA',
  })
  @IsString()
  location: string;

  @ApiProperty({
    description: 'Maximum capacity of the shelter',
    example: 50,
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  capacity: number;

  @ApiPropertyOptional({
    description: 'Contact phone number',
    example: '(415) 555-0100',
  })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    description: 'Contact email address',
    example: 'contact@happypaws.org',
  })
  @IsEmail()
  email: string;

  @ApiPropertyOptional({
    description: 'Whether the shelter is currently active',
    example: true,
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;
}

