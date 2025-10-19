import { DeepPartial, QueryRunner, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';

import { UserEntity } from '../entities/user.entity';


@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repository: Repository<UserEntity>,
  ) {}

  async saveUser(
    model: DeepPartial<UserEntity>,
    queryRunner: QueryRunner,
  ): Promise<UserEntity | null> {
    const newUser = this.repository.create(model);
    return queryRunner.manager.save(UserEntity, newUser);
  }

  async findOneById(id: number): Promise<UserEntity | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findOneByEmail(email: string): Promise<UserEntity | null> {
    console.log('UserRepository instance:', this.repository);
    return this.repository.findOne({ where: { email } });
  }

  async findOneByPhone(phone: string): Promise<UserEntity | null> {
    return this.repository.findOne({ where: { phone } });
  }
}
