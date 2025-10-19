import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';

import { TransactionManager } from './transactions';
import { AuthModule } from './modules/auth.module';
import { DBModule } from './modules/db.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DBModule, AuthModule],
  controllers: [],
  providers: [TransactionManager],
})
export class AppModule {}
