import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { CommonModule } from './common/common.module';
import { SheltersModule } from './shelters/shelters.module';
import { PetsModule } from './pets/pets.module';
import { AdoptionApplicationsModule } from './adoption-applications/adoption-applications.module';

@Module({
  imports: [
    // Load environment variables globally
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // Database configuration
    DatabaseModule,
    // Feature modules
    CommonModule,
    SheltersModule,
    PetsModule,
    AdoptionApplicationsModule,
  ],
})
export class AppModule {}

