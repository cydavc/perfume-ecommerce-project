import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { BrandModule } from './brand/brand.module';
import { PerfumeModule } from './perfume/perfume.module';
import { OrderModule } from './order/order.module';
import { User } from './entities/user.entity';
import { Brand } from './entities/brand.entity';
import { Perfume } from './entities/perfume.entity';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [User, Brand, Perfume, Order, OrderItem],
      synchronize: true,
    }),
    AuthModule,
    BrandModule,
    PerfumeModule,
    OrderModule,
  ],
})
export class AppModule {}