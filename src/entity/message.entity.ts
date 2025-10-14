import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
} from 'typeorm';
import { ConversationEntity } from './conversation.entity';
import { UserEntity } from './user.entity';

@Entity('messages')
export class MessageEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => ConversationEntity, { onDelete: 'CASCADE' })
    conversation: ConversationEntity;

    @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
    sender: UserEntity;

    @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
    recipient: UserEntity;

    @Column({ nullable: true })
    text: string;

    @Column({ type: 'jsonb', default: [] })
    media: any[];

    @Column({ type: 'jsonb', nullable: true })
    call: any;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
