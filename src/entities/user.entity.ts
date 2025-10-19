import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';

import { PostEntity } from './post.entity';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 25, default: '', nullable: true })
  fullname: string;

  @Column({ length: 25, unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    default:
      'https://github.com/quygcd18687/images/blob/master/user.png?raw=true',
  })
  avatar: string;

  @Column({ default: 'user' })
  role: string;

  @Column({ default: 'male' })
  gender: string;

  @Column({ default: '', nullable: true })
  phone: string;

  @Column({ default: '', nullable: true })
  address: string;

  @Column({ default: 'user', length: 200 })
  status: string;

  @Column({ default: '', nullable: true })
  website: string;

  @ManyToMany(() => UserEntity, (user) => user.following)
  @JoinTable()
  followers: UserEntity[];

  @ManyToMany(() => UserEntity, (user) => user.followers)
  following: UserEntity[];

  @ManyToMany(() => PostEntity)
  @JoinTable()
  savedPost: PostEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
