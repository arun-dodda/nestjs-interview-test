import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Pet } from './pet.entity';

export enum LivingSituation {
  HOUSE = 'HOUSE',
  APARTMENT = 'APARTMENT',
  OTHER = 'OTHER',
}

export enum ApplicationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

@Entity('adoption_applications')
export class AdoptionApplication {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  pet_id: string;

  @Column()
  applicant_name: string;

  @Column()
  applicant_email: string;

  @Column()
  applicant_phone: string;

  @Column({ default: false })
  has_experience: boolean;

  @Column({
    type: 'enum',
    enum: LivingSituation,
  })
  living_situation: LivingSituation;

  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    default: ApplicationStatus.PENDING,
  })
  application_status: ApplicationStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  applied_at: Date;

  @Column({ type: 'timestamp', nullable: true })
  reviewed_at: Date;

  @ManyToOne(() => Pet, (pet) => pet.applications)
  @JoinColumn({ name: 'pet_id' })
  pet: Pet;
}

