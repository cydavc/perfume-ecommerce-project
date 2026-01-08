import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Brand } from './brand.entity';

@Entity('perfumes')
export class Perfume {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column()
  size: string;

  @Column({ default: 0 })
  stock: number;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ nullable: true })
  category: string;

  @ManyToOne(() => Brand, (brand) => brand.perfumes, { eager: true })
  brand: Brand;

  @CreateDateColumn()
  createdAt: Date;
}