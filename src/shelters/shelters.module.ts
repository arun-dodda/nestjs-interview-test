import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SheltersController } from './shelters.controller';
import { SheltersService } from './shelters.service';
import { Shelter } from '../entities/shelter.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Shelter])],
  controllers: [SheltersController],
  providers: [SheltersService],
  exports: [SheltersService],
})
export class SheltersModule {}

