import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    ManyToMany,
    JoinTable,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { PostEntity } from './post.entity';

@Entity('comments')
export class CommentEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    content: string;

    @Column({ type: 'jsonb', nullable: true })
    tag: any;

    @Column({ type: 'uuid', nullable: true })
    reply: string;

    @ManyToMany(() => UserEntity)
    @JoinTable({
        name: 'comment_likes',
        joinColumn: { name: 'commentId' },
        inverseJoinColumn: { name: 'userId' },
    })
    likes: UserEntity[];

    @ManyToOne(() => UserEntity, (user) => user.id, { onDelete: 'CASCADE' })
    user: UserEntity;

    @ManyToOne(() => PostEntity, (post) => post.id, { onDelete: 'CASCADE' })
    post: PostEntity;

    @Column({ type: 'uuid', nullable: true })
    postUserId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
