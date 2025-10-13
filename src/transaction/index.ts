import { DataSource, EntityManager } from 'typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TransactionManager {
  constructor(private readonly dataSource: DataSource) {}

  async beginTransaction(): Promise<EntityManager> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    return queryRunner.manager;
  }

  async commit(manager: EntityManager): Promise<void> {
    await manager.queryRunner?.commitTransaction();
    await manager.queryRunner?.release();
  }

  async rollback(manager: EntityManager): Promise<void> {
    await manager.queryRunner?.rollbackTransaction();
    await manager.queryRunner?.release();
  }
}
