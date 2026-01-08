import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PerfumeController } from './perfume.controller';
import { PerfumeService } from './perfume.service';
import { Perfume } from '../entities/perfume.entity';
import { Brand } from '../entities/brand.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Perfume, Brand])],
  controllers: [PerfumeController],
  providers: [PerfumeService],
})
export class PerfumeModule {}