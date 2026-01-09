import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('automation_results')
export class AutomationResult {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    automationId: string; // A401

    @Column()
    ticketId: string; // T1001

    @Column()
    actionExecuted: string;

    @Column()
    result: string;

    @Column('int')
    timeTakenSeconds: number;

    @CreateDateColumn()
    executedAt: Date;
}
