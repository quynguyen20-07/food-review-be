// src/service/auth.service.ts
import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { UserEntity } from 'src/entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { RefreshTokenRepository } from '../repositories/refresh-token.repository';
import { UserRepository } from '../repositories/user.repository';
import { LoginDto, RegisterDto } from '../dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly refreshTokenRepository: RefreshTokenRepository,
    private readonly dataSource: DataSource,
    private readonly jwtService: JwtService,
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
      throw new BadRequestException(
        error?.message || 'Failed to register user',
      );
    } finally {
      await queryRunner.release();
    }
  }

  async login(
    loginDto: LoginDto,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const { email, password } = loginDto;
    const user = await this.userRepository.findOneByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload, { expiresIn: '1d' });
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
    const jwtDecode = this.jwtService.decode(refreshToken) as { exp: number };

    const tokenEntity = {
      token: refreshToken,
      user,
      expiry_date: new Date(jwtDecode.exp * 1000),
    };

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await this.refreshTokenRepository.saveToken(tokenEntity, queryRunner);
      await queryRunner.commitTransaction();
      return { accessToken, refreshToken };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new BadRequestException('Failed to save refresh token');
    } finally {
      await queryRunner.release();
    }
  }

  async refreshToken(
    refreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const tokenEntity = await this.refreshTokenRepository.findOneByToken(
      refreshToken,
    );
    if (!tokenEntity || tokenEntity.expiry_date < new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const user = tokenEntity.user;
    const payload = { sub: user.id, email: user.email, role: user.role };
    const newAccessToken = this.jwtService.sign(payload, { expiresIn: '1d' });
    const newRefreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
    const newJwtDecode = this.jwtService.decode(newRefreshToken) as {
      exp: number;
    };

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await this.refreshTokenRepository.deleteToken(refreshToken, queryRunner);
      const newTokenEntity = {
        token: newRefreshToken,
        user,
        expiry_date: new Date(newJwtDecode.exp * 1000),
      };
      await this.refreshTokenRepository.saveToken(newTokenEntity, queryRunner);
      await queryRunner.commitTransaction();
      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new BadRequestException('Failed to refresh token');
    } finally {
      await queryRunner.release();
    }
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findOneByEmail(email);
  }
}
