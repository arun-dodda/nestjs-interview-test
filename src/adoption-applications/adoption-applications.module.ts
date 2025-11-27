import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdoptionApplicationsController } from './adoption-applications.controller';
import { AdoptionApplicationsService } from './adoption-applications.service';
import { AdoptionApplication } from '../entities/adoption-application.entity';
import { Pet } from '../entities/pet.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AdoptionApplication, Pet])],
  controllers: [AdoptionApplicationsController],
  providers: [AdoptionApplicationsService],
})
export class AdoptionApplicationsModule {}

