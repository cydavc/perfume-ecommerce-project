import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Perfume } from '../entities/perfume.entity';
import { Brand } from '../entities/brand.entity';

@Injectable()
export class PerfumeService {
  constructor(
    @InjectRepository(Perfume)
    private perfumeRepo: Repository<Perfume>,
    @InjectRepository(Brand)
    private brandRepo: Repository<Brand>,
  ) {}

  findAll() {
    return this.perfumeRepo.find({ relations: ['brand'] });
  }

  findOne(id: number) {
    return this.perfumeRepo.findOne({ where: { id }, relations: ['brand'] });
  }

  async create(data: any) {
    const brand = await this.brandRepo.findOne({ where: { id: data.brandId } });
    const perfume = this.perfumeRepo.create({ ...data, brand });
    return this.perfumeRepo.save(perfume);
  }

  async update(id: number, data: any) {
    if (data.brandId) {
      const brand = await this.brandRepo.findOne({ where: { id: data.brandId } });
      data.brand = brand;
      delete data.brandId;
    }
    await this.perfumeRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.perfumeRepo.delete(id);
    return { deleted: true };
  }
}