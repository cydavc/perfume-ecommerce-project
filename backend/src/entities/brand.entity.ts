import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';
import { Perfume } from './perfume.entity';

@Entity('brands')
export class Brand {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ nullable: true })
  country: string;

  @Column({ nullable: true })
  logoUrl: string;

  @OneToMany(() => Perfume, (perfume) => perfume.brand)
  perfumes: Perfume[];

  @CreateDateColumn()
  createdAt: Date;
}