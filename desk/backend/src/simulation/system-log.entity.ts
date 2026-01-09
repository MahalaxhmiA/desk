import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('system_logs')
export class SystemLog {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    logId: string; // From CSV (L301)

    @Column()
    service: string;

    @Column()
    message: string;

    @Column()
    severity: string;

    @CreateDateColumn()
    timestamp: Date;
}
