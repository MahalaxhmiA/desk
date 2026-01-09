import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Ticket } from '../tickets/ticket.entity';

@Entity('comments')
export class Comment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'text' })
    content: string;

    @ManyToOne(() => User, { eager: true })
    user: User;

    @ManyToOne(() => Ticket, (ticket) => ticket.comments)
    ticket: Ticket;

    @Column({ default: false })
    isInternal: boolean;

    @CreateDateColumn()
    createdAt: Date;
}
