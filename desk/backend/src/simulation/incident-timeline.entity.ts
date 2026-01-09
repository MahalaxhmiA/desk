import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('incident_timeline')
export class IncidentTimeline {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    incidentId: string; // I901

    @Column()
    ticketId: string; // T1001

    @Column()
    event: string; // IssueDetected

    @Column()
    time: string; // 09:10
}
