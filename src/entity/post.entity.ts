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
import { CommentEntity } from './comment.entity';

@Entity('posts')
export class PostEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ nullable: true })
    content: string;

    @Column({ type: 'jsonb', array: false, default: [] })
    images: string[];

    @ManyToMany(() => UserEntity)
    @JoinTable({
        name: 'post_likes',
        joinColumn: { name: 'postId' },
        inverseJoinColumn: { name: 'userId' },
    })
    likes: UserEntity[];

    @ManyToMany(() => CommentEntity)
    @JoinTable({
        name: 'post_comments',
        joinColumn: { name: 'postId' },
        inverseJoinColumn: { name: 'commentId' },
    })
    comments: CommentEntity[];

    @ManyToOne(() => UserEntity, (user) => user.id, { onDelete: 'CASCADE' })
    user: UserEntity;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
