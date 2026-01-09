import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('admin_logs')
export class AdminLog {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    adminId: string; // A501

    @Column()
    action: string; // DisableAutomation

    @Column()
    target: string; // R1103

    @Column()
    time: string; // 10:30
}
