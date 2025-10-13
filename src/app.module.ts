import { Module } from '@nestjs/common';

import { AuthModule } from './module/auth.module';
import { AppController } from './app.controller';
import { DbModule } from './module/db.module';
import { AppService } from './app.service';

@Module({
  imports: [DbModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
