import { Transactional } from 'src/decorator/transaction.decorator';
import { UserRepository } from 'src/repositories/user.repository';
import { Injectable, BadRequestException } from '@nestjs/common';
import { UserEntity } from 'src/entity/user.entity';
import { RegisterDto } from 'src/dto';
import * as bcrypt from 'bcrypt';
import { TransactionManager } from 'src/transaction';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly tm: TransactionManager,
  ) { }

  @Transactional()
  async register(registerDto: RegisterDto): Promise<UserEntity> {
    const { username, email, password } = registerDto;

    const existingUser = await this.userRepository.findOneByEmail(email);
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.userRepository.create({
      username,
      email,
      password: hashedPassword,
    });

    return this.tm.withTransaction(async (manager) => {
      return this.userRepository.saveUser(manager, user);
    });
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findOneByEmail(email);
  }
}