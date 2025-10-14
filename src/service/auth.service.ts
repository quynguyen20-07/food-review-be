import { Transactional } from 'src/decorator/transaction.decorator';
import { UserRepository } from 'src/repositories/user.repository';
import { Injectable, BadRequestException } from '@nestjs/common';
import { TransactionManager } from 'src/transaction';
import { UserEntity } from 'src/entity/user.entity';
import { RegisterDto } from 'src/dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly tm: TransactionManager,
  ) { }

  @Transactional()
  async register(registerDto: RegisterDto): Promise<UserEntity> {
    const { phone, email, password } = registerDto;

    const existingUser = await this.userRepository.findOneByEmailOrPhone(email);
    if (existingUser) {
      throw new BadRequestException('Email or phone already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.userRepository.create({
      phone,
      email,
      password: hashedPassword,
    });
    return this.userRepository.save(user);
  }


  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findOneByEmail(email);
  }
}
