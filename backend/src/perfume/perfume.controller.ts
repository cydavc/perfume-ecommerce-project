import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PerfumeService } from './perfume.service';

@Controller('perfumes')
export class PerfumeController {
  constructor(private readonly perfumeService: PerfumeService) {}

  @Get()
  findAll() {
    return this.perfumeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.perfumeService.findOne(+id);
  }

  @Post()
  create(@Body() data: any) {
    return this.perfumeService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.perfumeService.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.perfumeService.remove(+id);
  }
}