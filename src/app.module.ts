import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';

import { TransactionManager } from './transaction';
import { AuthModule } from './module/auth.module';
import { DBModule } from './module/db.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DBModule, AuthModule],
  controllers: [],
  providers: [TransactionManager],
})
export class AppModule {}
