import { AuthRepository } from 'src/repositories/auth.repository';
import { UserEntity } from 'src/entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly authRepository: AuthRepository,
  ) {}

  async register(registerDto: RegisterDto): Promise<UserEntity> {
    const { username, email, password } = registerDto;

    const existingUser = await this.authRepository.findOne({
      where: { email },
    });
    if (existingUser) {
      throw new Error('Email already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.authRepository.create({
      username,
      email,
      password: hashedPassword,
    });
    return this.authRepository.save(user);
  }

  async findByEmail(email: string): Promise<UserEntity | undefined> {
    return this.authRepository.findOne({ where: { email } });
  }
}
