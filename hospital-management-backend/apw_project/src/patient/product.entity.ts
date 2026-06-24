import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  category!: string;

  @Column()
  price!: string;

  @Column({ default: 'In Stock' })
  stockStatus!: string;

  @Column({ type: 'integer', default: 0 })
  quantityAvailable!: number;

  @Column({ type: 'text', nullable: true })
  description?: string; // 👈 Notice '?' is used here because it is nullable
}