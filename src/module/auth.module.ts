import { TransactionInterceptor } from 'src/interceptor/transaction.interceptor';
import { UserRepository } from 'src/repositories/user.repository';
import { AuthController } from 'src/controller/auth.controller';
import { AuthService } from 'src/service/auth.service';
import { TransactionManager } from 'src/transaction';
import { UserEntity } from 'src/entity/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';

import { DBModule } from './db.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity]), DBModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    UserRepository,
    TransactionManager,
    TransactionInterceptor,
  ],
  exports: [AuthService],
})
export class AuthModule {}
