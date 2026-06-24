import { Entity, Column, PrimaryGeneratedColumn, OneToOne, OneToMany, JoinColumn } from 'typeorm';
import { MedicalRecord } from './medical-record.entity'; 
import { Appointment } from './appointment.entity';     

@Entity()
export class Patient {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  age!: number;

  @Column()
  gender!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  phone!: string;

  @Column()
  address!: string;

  @Column()
  nidNumber!: string;

  @Column()
  nidImage!: string;

  @Column({ nullable: true }) 
  password!: string;

  // Relationship 1: One-to-One 
  @OneToOne(() => MedicalRecord, (record) => record.patient, { cascade: true })
  @JoinColumn()
  medicalRecord?: MedicalRecord;

  // Relationship 2: One-to-Many 
  @OneToMany(() => Appointment, (appointment) => appointment.patient)
  appointments?: Appointment[];
}