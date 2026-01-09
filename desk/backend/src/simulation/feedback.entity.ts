import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('feedback')
export class Feedback {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    feedbackId: string; // F501

    @Column()
    ticketId: string; // T1001

    @Column('int')
    rating: number; // 1-5

    @Column()
    technicianFeedback: string;

    @CreateDateColumn()
    createdAt: Date;
}
