import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket } from '../tickets/ticket.entity';

@Injectable()
export class AnalyticsService {
    constructor(
        @InjectRepository(Ticket)
        private ticketsRepository: Repository<Ticket>,
    ) { }

    async getDashboardStats() {
        const totalTickets = await this.ticketsRepository.count();

        const statusCounts = await this.ticketsRepository
            .createQueryBuilder('ticket')
            .select('ticket.status', 'status')
            .addSelect('COUNT(ticket.id)', 'count')
            .groupBy('ticket.status')
            .getRawMany();

        const priorityCounts = await this.ticketsRepository
            .createQueryBuilder('ticket')
            .select('ticket.priority', 'priority')
            .addSelect('COUNT(ticket.id)', 'count')
            .groupBy('ticket.priority')
            .getRawMany();

        // Volume over last 7 days
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const volumeHistory = await this.ticketsRepository
            .createQueryBuilder('ticket')
            .select('DATE(ticket.createdAt)', 'date')
            .addSelect('COUNT(ticket.id)', 'count')
            .where('ticket.createdAt >= :sevenDaysAgo', { sevenDaysAgo })
            .groupBy('DATE(ticket.createdAt)')
            .orderBy('date', 'ASC')
            .getRawMany();

        const statsMap: Record<string, number> = statusCounts.reduce((acc, curr) => ({ ...acc, [curr.status]: +curr.count }), {});
        const activeTickets = (statsMap['open'] || 0) + (statsMap['pending'] || 0);
        const resolvedTickets = (statsMap['resolved'] || 0) + (statsMap['closed'] || 0);

        return {
            totalTickets,
            activeTickets,
            resolvedTickets,
            avgResponseTime: '12m', // Mock for now until we have timestamps logic
            customerSatisfaction: 4.8, // Mock CSAT
            statusCounts: statsMap,
            priorityCounts: priorityCounts.reduce((acc, curr) => ({ ...acc, [curr.priority]: +curr.count }), {}),
            volumeHistory
        };
    }
}
