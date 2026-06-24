import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { Patient } from './patient.entity';
import { Exclude } from 'class-transformer';

@Entity()
export class MedicalRecord {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  bloodGroup!: string;

  @Column({ nullable: true })
  allergies!: string;

@Exclude()
  @OneToOne(() => Patient, (patient) => patient.medicalRecord)
  
  patient!: Patient;
}