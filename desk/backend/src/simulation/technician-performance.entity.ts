import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('technician_performance')
export class TechnicianPerformance {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    technicianId: string; // T901

    @Column('int')
    ticketsResolved: number;

    @Column('int')
    avgResolutionTime: number;

    @Column('int')
    automationAssists: number;
}
