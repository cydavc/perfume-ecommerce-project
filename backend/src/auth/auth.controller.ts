import { Controller, Post, Body, Get, Headers } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: { email: string; password: string; fullName: string; role?: string }) {
    return this.authService.register(body.email, body.password, body.fullName, body.role);
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @Get('me')
  async getMe(@Headers('user-id') userId: string) {
    return this.authService.getMe(parseInt(userId));
  }
}