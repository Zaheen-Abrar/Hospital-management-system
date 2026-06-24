import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('doctors')
export class Doctor {
  @PrimaryGeneratedColumn()
  id!: number; // 👈 Added '!' here

  @Column()
  name!: string; // 👈 Added '!' here

  @Column()
  specialty!: string; // 👈 Added '!' here

  @Column({ name: 'room_number' })
  room!: string; // 👈 Added '!' here

  @Column({ name: 'available_hours' })
  available!: string; // 👈 Added '!' here

  @Column({ type: 'integer', default: 500 })
  consultationFee!: number; // 👈 Added '!' here

  @Column({ type: 'boolean', default: true })
  isActive!: boolean; // 👈 Added '!' here
}