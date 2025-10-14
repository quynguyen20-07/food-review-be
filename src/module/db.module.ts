import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {

        return ({
          type: 'postgres',
          host: configService.get<string>('DB_POSTGRE_HOST'),
          port: configService.get<number>('DB_POSTGRE_PORT'),
          database: configService.get<string>('DB_POSTGRE_DATABASE'),
          username: configService.get<string>('DB_POSTGRE_USERNAME'),
          password: configService.get<string>('DB_POSTGRE_PASSWORD'),
          synchronize:
            configService.get<string>('DB_POSTGRE_SYNCHRONIZE') === 'true',
          logging: configService.get<string>('DB_POSTGRE_LOGGING') === 'true',
          entities: [__dirname + '/../**/*.entity.{ts,js}'],
          namingStrategy: new SnakeNamingStrategy(),
        })
      },
    }),
  ],
})
export class DBModule { }
