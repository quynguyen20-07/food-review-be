import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
} from 'typeorm';
import { UserEntity } from './user.entity';

@Entity('notifications')
export class NotifyEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
    user: UserEntity;

    @Column({ type: 'uuid', array: true, default: [] })
    recipients: string[];

    @Column({ nullable: true })
    url: string;

    @Column({ nullable: true })
    text: string;

    @Column({ nullable: true })
    content: string;

    @Column({ nullable: true })
    image: string;

    @Column({ default: false })
    isRead: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
