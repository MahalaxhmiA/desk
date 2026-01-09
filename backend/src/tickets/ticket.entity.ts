import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { User } from '../users/user.entity';
import { Comment } from './comment.entity';

export enum TicketStatus {
    OPEN = 'open',
    PENDING = 'pending',
    RESOLVED = 'resolved',
    CLOSED = 'closed',
}

export enum TicketPriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
    CRITICAL = 'critical',
}

@Entity('tickets')
@Index(['status', 'priority'])
export class Ticket {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'simple-enum', enum: TicketStatus, default: TicketStatus.OPEN })
    status: TicketStatus;

    @Column({ type: 'simple-enum', enum: TicketPriority, default: TicketPriority.MEDIUM })
    priority: TicketPriority;

    @Column({ nullable: true })
    category: string;

    @ManyToOne(() => User, (user) => user.tickets, { eager: true })
    user: User;

    @ManyToOne(() => User, (user) => user.assignedTickets, { nullable: true })
    assignedAgent: User;

    @OneToMany(() => Comment, (comment) => comment.ticket)
    comments: Comment[];

    @Column('float', { nullable: true })
    aiConfidenceScore: number;

    @Column('float', { nullable: true })
    sentimentScore: number;

    @Column({ nullable: true })
    aiPrediction: string; // JSON string for detailed AI analysis

    @Column({ nullable: true })
    slaDeadline: Date;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
