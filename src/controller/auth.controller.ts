import {
  Post,
  Body,
  UsePipes,
  ValidationPipe,
  Controller,
} from '@nestjs/common';
import { AuthService } from 'src/service/auth.service';
import { RegisterDto } from 'src/dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UsePipes(new ValidationPipe({ transform: true }))
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }
}
