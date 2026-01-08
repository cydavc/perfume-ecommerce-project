import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { User } from '../entities/user.entity';
import { Perfume } from '../entities/perfume.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepo: Repository<OrderItem>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
    @InjectRepository(Perfume)
    private perfumeRepo: Repository<Perfume>,
  ) {}

  async findAll() {
    return this.orderRepo.find({ 
      relations: ['user', 'items', 'items.perfume', 'items.perfume.brand'] 
    });
  }

  async findByUser(userId: number) {
    return this.orderRepo.find({ 
      where: { user: { id: userId } },
      relations: ['items', 'items.perfume', 'items.perfume.brand'] 
    });
  }

  async findOne(id: number) {
    return this.orderRepo.findOne({ 
      where: { id },
      relations: ['user', 'items', 'items.perfume', 'items.perfume.brand'] 
    });
  }

  async create(data: any) {
    const user = await this.userRepo.findOne({ where: { id: data.userId } });
    
    if (!user) {
      throw new Error('Kullanıcı bulunamadı');
    }

    // perfumeIds'den miktar hesapla: [1, 1, 1, 2, 2] -> {1: 3, 2: 2}
    const perfumeCounts: Record<number, number> = {};
    data.perfumeIds.forEach((id: number) => {
      perfumeCounts[id] = (perfumeCounts[id] || 0) + 1;
    });

    const uniquePerfumeIds = Object.keys(perfumeCounts).map(Number);
    const perfumes = await this.perfumeRepo.findByIds(uniquePerfumeIds);

    // Stok kontrolü
    for (const perfume of perfumes) {
      const orderedQuantity = perfumeCounts[perfume.id];
      
      if (perfume.stock < orderedQuantity) {
        throw new Error(`Yetersiz stok: ${perfume.name} (Kalan: ${perfume.stock}, İstenen: ${orderedQuantity})`);
      }
    }

    // Order oluştur
    const order = this.orderRepo.create({
      user,
      totalPrice: data.totalPrice,
      shippingAddress: data.shippingAddress,
      notes: data.notes || '',
      items: [],
    });

    const savedOrder = await this.orderRepo.save(order);

    // OrderItem'ları oluştur ve stokları güncelle
    const orderItems: OrderItem[] = [];
    
    for (const perfume of perfumes) {
      const quantity = perfumeCounts[perfume.id];
      
      // OrderItem oluştur
      const orderItem = this.orderItemRepo.create({
        order: savedOrder,
        perfume,
        quantity,
        price: perfume.price,
      });
      
      orderItems.push(orderItem);
      
      // Stoktan düş
      perfume.stock -= quantity;
      await this.perfumeRepo.save(perfume);
    }

    await this.orderItemRepo.save(orderItems);

    // Tüm ilişkilerle birlikte döndür
    return this.findOne(savedOrder.id);
  }

  async updateStatus(id: number, status: string) {
    await this.orderRepo.update(id, { status: status as any });
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.orderRepo.delete(id);
    return { deleted: true };
  }
}