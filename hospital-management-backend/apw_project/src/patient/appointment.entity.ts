import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Patient } from './patient.entity';
import { Exclude } from 'class-transformer';

@Entity()
export class Appointment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  appointmentDate!: string;

  @Column()
  doctorName!: string;

  @Exclude()
  @ManyToOne(() => Patient, (patient) => patient.appointments)
  patient!: Patient;
}