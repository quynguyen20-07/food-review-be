import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from 'src/service/auth.service';
import { RegisterDto } from 'src/dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }
}
