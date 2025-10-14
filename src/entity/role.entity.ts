import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 25 })
  fullname: string;

  @Column({ unique: true, length: 25 })
  username: string;

  @Column({ unique: true, length: 25 })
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

  @Column({ nullable: true })
  number: string;

  @Column({ nullable: true })
  address: string;

  @Column({ default: 'user', length: 200 })
  status: string;

  @Column({ nullable: true })
  website: string;

  @ManyToMany(() => UserEntity)
  @JoinTable({
    name: 'user_followers',
    joinColumn: { name: 'userId' },
    inverseJoinColumn: { name: 'followerId' },
  })
  followers: UserEntity[];

  @ManyToMany(() => UserEntity)
  @JoinTable({
    name: 'user_following',
    joinColumn: { name: 'userId' },
    inverseJoinColumn: { name: 'followingId' },
  })
  following: UserEntity[];

  @ManyToMany(() => UserEntity)
  @JoinTable({
    name: 'user_saved_posts',
    joinColumn: { name: 'userId' },
    inverseJoinColumn: { name: 'savedUserId' },
  })
  savedPost: UserEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt?: Date;
}
