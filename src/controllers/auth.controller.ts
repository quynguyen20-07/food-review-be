import {
  Post,
  Body,
  UsePipes,
  ValidationPipe,
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from 'src/services/auth.service';
import { LoginDto, RegisterDto } from 'src/dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UsePipes(new ValidationPipe({ transform: true }))
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('profile')
  getProfile(@Req() req) {
    return req.user;
  }
}
