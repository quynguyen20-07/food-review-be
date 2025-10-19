import { RefreshTokenEntity } from 'src/entities/refresh-token.entity';
import { DeepPartial, QueryRunner, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class RefreshTokenRepository {
  constructor(
    @InjectRepository(RefreshTokenEntity)
    private readonly repository: Repository<RefreshTokenEntity>,
  ) {}

  async saveToken(
    model: DeepPartial<RefreshTokenEntity>,
    queryRunner: QueryRunner,
  ): Promise<RefreshTokenEntity> {
    const newToken = this.repository.create(model);
    return queryRunner.manager.save(RefreshTokenEntity, newToken);
  }

  async findOneByToken(token: string): Promise<RefreshTokenEntity | null> {
    return this.repository.findOne({ where: { token }, relations: ['user'] });
  }

  async deleteToken(token: string, queryRunner: QueryRunner): Promise<void> {
    await queryRunner.manager.delete(RefreshTokenEntity, { token });
  }
}
