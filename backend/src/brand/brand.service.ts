import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from '../entities/brand.entity';

@Injectable()
export class BrandService {
  constructor(
    @InjectRepository(Brand)
    private brandRepo: Repository<Brand>,
  ) {}

  findAll() {
    return this.brandRepo.find({ relations: ['perfumes'] });
  }

  findOne(id: number) {
    return this.brandRepo.findOne({ where: { id }, relations: ['perfumes'] });
  }

  create(data: any) {
    const brand = this.brandRepo.create(data);
    return this.brandRepo.save(brand);
  }

  async update(id: number, data: any) {
    await this.brandRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.brandRepo.delete(id);
    return { deleted: true };
  }
}