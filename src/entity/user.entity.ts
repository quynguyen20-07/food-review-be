import { Gender, UserRole, UserStatus } from 'src/enum';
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

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @Column({
    type: 'enum',
    enum: Gender,
    default: Gender.MALE,
  })
  gender: Gender;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  address: string;

  @Column({
    type: 'enum',
    enum: UserStatus,
    default: UserStatus.ACTIVE,
  })
  status: UserStatus;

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
