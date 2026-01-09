import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('conversations')
export class Conversation {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    userId: string;

    @Column({ nullable: true })
    ticketId: string;

    @Column('simple-json')
    messages: {
        sender: string;
        content: string;
        timestamp: Date;
        sentiment?: string;
    }[];

    @Column({ default: 'active' })
    status: string;

    @CreateDateColumn()
    createdAt: Date;
}
