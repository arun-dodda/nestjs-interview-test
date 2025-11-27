import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Shelter } from './shelter.entity';
import { AdoptionApplication } from './adoption-application.entity';

export enum Species {
  DOG = 'DOG',
  CAT = 'CAT',
  RABBIT = 'RABBIT',
  BIRD = 'BIRD',
  OTHER = 'OTHER',
}

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  UNKNOWN = 'UNKNOWN',
}

export enum AdoptionStatus {
  AVAILABLE = 'AVAILABLE',
  PENDING = 'PENDING',
  ADOPTED = 'ADOPTED',
}

@Entity('pets')
export class Pet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: Species,
  })
  species: Species;

  @Column({ nullable: true })
  breed: string;

  @Column({ type: 'int' })
  age: number;

  @Column({
    type: 'enum',
    enum: Gender,
  })
  gender: Gender;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: AdoptionStatus,
    default: AdoptionStatus.AVAILABLE,
  })
  adoption_status: AdoptionStatus;

  @Column({ type: 'timestamp' })
  rescue_date: Date;

  @Column({ type: 'timestamp', nullable: true })
  adoption_date: Date;

  @Column()
  shelter_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Shelter, (shelter) => shelter.pets)
  @JoinColumn({ name: 'shelter_id' })
  shelter: Shelter;

  @OneToMany(() => AdoptionApplication, (application) => application.pet)
  applications: AdoptionApplication[];
}

