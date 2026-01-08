import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async register(email: string, password: string, fullName: string, role?: string) {
    const existing = await this.userRepo.findOne({ where: { email } });
    if (existing) {
      throw new UnauthorizedException('Email already exists');
    }

    const user = this.userRepo.create({
      email,
      password,
      fullName,
      role: role === 'admin' ? UserRole.ADMIN : UserRole.CUSTOMER,
    });

    await this.userRepo.save(user);

    return {
      success: true,
      user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
    };
  }

  async login(email: string, password: string) {
    const user = await this.userRepo.findOne({ where: { email, password } });
    
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      success: true,
      user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
    };
  }

  async getMe(userId: number) {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return { id: user.id, email: user.email, fullName: user.fullName, role: user.role };
  }
}