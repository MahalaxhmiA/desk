import { Entity, Column, PrimaryGeneratedColumn, OneToMany, CreateDateColumn } from 'typeorm';
import { Ticket } from '../tickets/ticket.entity';

export enum UserRole {
    USER = 'user',
    AGENT = 'agent',
    ADMIN = 'admin',
    BOT = 'bot',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    email: string;

    @Column({ nullable: true })
    passwordHash: string; // Nullable for SSO/OAuth users in future

    @Column({ type: 'simple-enum', enum: UserRole, default: UserRole.USER })
    role: UserRole;

    @Column({ nullable: true })
    name: string;

    @OneToMany(() => Ticket, (ticket) => ticket.user)
    tickets: Ticket[];

    @OneToMany(() => Ticket, (ticket) => ticket.assignedAgent)
    assignedTickets: Ticket[];

    @CreateDateColumn()
    createdAt: Date;
}
