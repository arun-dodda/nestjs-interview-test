import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1700000000000 implements MigrationInterface {
  name = 'InitialSchema1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create shelters table
    await queryRunner.query(`
      CREATE TABLE "shelters" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying NOT NULL,
        "location" character varying NOT NULL,
        "capacity" integer NOT NULL,
        "phone" character varying,
        "email" character varying NOT NULL,
        "is_active" boolean NOT NULL DEFAULT true,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_shelters_name" UNIQUE ("name"),
        CONSTRAINT "PK_shelters" PRIMARY KEY ("id")
      )
    `);

    // Create pets table
    await queryRunner.query(`
      CREATE TYPE "pets_species_enum" AS ENUM('DOG', 'CAT', 'RABBIT', 'BIRD', 'OTHER')
    `);
    await queryRunner.query(`
      CREATE TYPE "pets_gender_enum" AS ENUM('MALE', 'FEMALE', 'UNKNOWN')
    `);
    await queryRunner.query(`
      CREATE TYPE "pets_adoption_status_enum" AS ENUM('AVAILABLE', 'PENDING', 'ADOPTED')
    `);
    await queryRunner.query(`
      CREATE TABLE "pets" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying NOT NULL,
        "species" "pets_species_enum" NOT NULL,
        "breed" character varying,
        "age" integer NOT NULL,
        "gender" "pets_gender_enum" NOT NULL,
        "description" text,
        "adoption_status" "pets_adoption_status_enum" NOT NULL DEFAULT 'AVAILABLE',
        "rescue_date" TIMESTAMP NOT NULL,
        "adoption_date" TIMESTAMP,
        "shelter_id" uuid NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_pets" PRIMARY KEY ("id"),
        CONSTRAINT "FK_pets_shelter" FOREIGN KEY ("shelter_id") REFERENCES "shelters"("id") ON DELETE CASCADE
      )
    `);

    // Create adoption_applications table
    await queryRunner.query(`
      CREATE TYPE "adoption_applications_living_situation_enum" AS ENUM('HOUSE', 'APARTMENT', 'OTHER')
    `);
    await queryRunner.query(`
      CREATE TYPE "adoption_applications_application_status_enum" AS ENUM('PENDING', 'APPROVED', 'REJECTED')
    `);
    await queryRunner.query(`
      CREATE TABLE "adoption_applications" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "pet_id" uuid NOT NULL,
        "applicant_name" character varying NOT NULL,
        "applicant_email" character varying NOT NULL,
        "applicant_phone" character varying NOT NULL,
        "has_experience" boolean NOT NULL DEFAULT false,
        "living_situation" "adoption_applications_living_situation_enum" NOT NULL,
        "application_status" "adoption_applications_application_status_enum" NOT NULL DEFAULT 'PENDING',
        "notes" text,
        "applied_at" TIMESTAMP NOT NULL DEFAULT now(),
        "reviewed_at" TIMESTAMP,
        CONSTRAINT "PK_adoption_applications" PRIMARY KEY ("id"),
        CONSTRAINT "FK_adoption_applications_pet" FOREIGN KEY ("pet_id") REFERENCES "pets"("id") ON DELETE CASCADE
      )
    `);

    // Create indexes
    await queryRunner.query(`
      CREATE INDEX "IDX_pets_shelter_id" ON "pets" ("shelter_id")
    `);
    await queryRunner.query(`
      CREATE INDEX "IDX_pets_adoption_status" ON "pets" ("adoption_status")
    `);
    await queryRunner.query(`
      CREATE INDEX "IDX_pets_species" ON "pets" ("species")
    `);
    await queryRunner.query(`
      CREATE INDEX "IDX_adoption_applications_pet_id" ON "adoption_applications" ("pet_id")
    `);
    await queryRunner.query(`
      CREATE INDEX "IDX_adoption_applications_status" ON "adoption_applications" ("application_status")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_adoption_applications_status"`);
    await queryRunner.query(`DROP INDEX "IDX_adoption_applications_pet_id"`);
    await queryRunner.query(`DROP INDEX "IDX_pets_species"`);
    await queryRunner.query(`DROP INDEX "IDX_pets_adoption_status"`);
    await queryRunner.query(`DROP INDEX "IDX_pets_shelter_id"`);
    await queryRunner.query(`DROP TABLE "adoption_applications"`);
    await queryRunner.query(`DROP TYPE "adoption_applications_application_status_enum"`);
    await queryRunner.query(`DROP TYPE "adoption_applications_living_situation_enum"`);
    await queryRunner.query(`DROP TABLE "pets"`);
    await queryRunner.query(`DROP TYPE "pets_adoption_status_enum"`);
    await queryRunner.query(`DROP TYPE "pets_gender_enum"`);
    await queryRunner.query(`DROP TYPE "pets_species_enum"`);
    await queryRunner.query(`DROP TABLE "shelters"`);
  }
}

