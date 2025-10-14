import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';

import { TransactionManager } from './transaction';
import { AuthModule } from './module/auth.module';
import { DBModule } from './module/db.module';
import { HealthController } from './controller/health.controller';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DBModule, AuthModule],
  controllers: [HealthController],
  providers: [TransactionManager],
})
export class AppModule { }
