import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { User } from '../entities/user.entity';
import { Perfume } from '../entities/perfume.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, OrderItem, User, Perfume])],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}