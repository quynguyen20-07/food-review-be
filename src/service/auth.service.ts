import { UserRepository } from 'src/repositories/user.repository';
import { Injectable, BadRequestException } from '@nestjs/common';
import { UserEntity } from 'src/entity/user.entity';
import { RegisterDto } from 'src/dto';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly dataSource: DataSource,
  ) {}

  async register(registerDto: RegisterDto): Promise<UserEntity> {
    const { email, phone, password } = registerDto;

    if (!email && !phone) {
      throw new BadRequestException('Either email or phone is required');
    }

    if (email) {
      const existingUserByEmail = await this.userRepository.findOneByEmail(
        email,
      );
      if (existingUserByEmail) {
        throw new BadRequestException('Email already exists');
      }
    }

    if (phone) {
      const existingUserByPhone = await this.userRepository.findOneByPhone(
        phone,
      );
      if (existingUserByPhone) {
        throw new BadRequestException('Phone number already exists');
      }
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = {
      email,
      phone,
      password: hashedPassword,
    };

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const savedUser = await this.userRepository.saveUser(user, queryRunner);
      await queryRunner.commitTransaction();
      return savedUser;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new BadRequestException(error?.message);
    } finally {
      await queryRunner.release();
    }
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findOneByEmail(email);
  }
}
