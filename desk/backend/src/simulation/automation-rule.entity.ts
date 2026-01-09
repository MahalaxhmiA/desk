import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('automation_rules')
export class AutomationRule {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    ruleId: string; // R1101

    @Column()
    condition: string; // DiskUsage>90

    @Column()
    action: string; // ClearLogsAndRestart

    @Column()
    approvalRequired: boolean;
}
