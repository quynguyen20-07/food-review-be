import { DataSource, EntityManager } from 'typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TransactionManager {
  constructor(private readonly dataSource: DataSource) {}

  async beginTransaction(): Promise<EntityManager> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.startTransaction();
    return queryRunner.manager;
  }

  async commit(manager: EntityManager) {
    const queryRunner = manager.queryRunner;
    if (queryRunner && queryRunner.isTransactionActive) {
      await queryRunner.commitTransaction();
      await queryRunner.release();
    }
  }

  async rollback(manager: EntityManager) {
    const queryRunner = manager.queryRunner;
    if (queryRunner && queryRunner.isTransactionActive) {
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
    }
  }
}
