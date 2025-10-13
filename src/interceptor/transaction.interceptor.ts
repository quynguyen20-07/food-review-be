import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { TRANSACTION_KEY } from 'src/constant/transaction.constants';
import { TransactionManager } from 'src/transaction';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class TransactionInterceptor implements NestInterceptor {
  constructor(
    private readonly tm: TransactionManager,
    private readonly reflector: Reflector,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const isTransactional = this.reflector.get<boolean>(
      TRANSACTION_KEY,
      context.getHandler(),
    );
    if (!isTransactional) return next.handle();

    const manager = await this.tm.beginTransaction();
    try {
      const request = context.switchToHttp().getRequest();
      request.manager = manager;

      const result = await next.handle().toPromise();
      await this.tm.commit(manager);
      return result;
    } catch (error) {
      await this.tm.rollback(manager);
      throw error;
    }
  }
}
