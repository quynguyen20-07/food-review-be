import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthRepository extends Repository<any> {
  constructor(private dataSource: DataSource) {
    super(null, dataSource.createEntityManager());
  }
}
