import { UserEntity } from 'src/entity/user.entity';
import { EntityManager, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRepository extends Repository<UserEntity> {
  async saveUser(
    manager: EntityManager,
    model: Partial<UserEntity>,
  ): Promise<UserEntity> {
    return this.save(model, { data: manager });
  }

  async findOneById(id: string): Promise<UserEntity | null> {
    return this.findOne({ where: { id } });
  }

  async findOneByEmail(email: string): Promise<UserEntity | null> {
    return this.findOne({ where: { email } });
  }

  async findOneByEmailOrPhone(value: string): Promise<UserEntity | null> {
    return this.findOne({
      where: [{ email: value }, { phone: value }],
    });
  }

}
