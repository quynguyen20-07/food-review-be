import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToMany,
    JoinTable,
} from 'typeorm';
import { UserEntity } from './user.entity';

@Entity('conversations')
export class ConversationEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToMany(() => UserEntity)
    @JoinTable({
        name: 'conversation_recipients',
        joinColumn: { name: 'conversationId' },
        inverseJoinColumn: { name: 'userId' },
    })
    recipients: UserEntity[];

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
