import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventsGateway } from '../gateway/events.gateway';
import { User, UserRole } from '../users/user.entity';
import { Ticket, TicketStatus, TicketPriority } from '../tickets/ticket.entity';
import { KnowledgeArticle } from '../knowledge/knowledge.entity';

@Injectable()
export class SimulationService implements OnModuleInit {
    constructor(
        private readonly eventsGateway: EventsGateway,
        @InjectRepository(User) private userRepository: Repository<User>,
        @InjectRepository(Ticket) private ticketRepository: Repository<Ticket>,
        @InjectRepository(KnowledgeArticle) private knowledgeRepository: Repository<KnowledgeArticle>,
    ) { }

    async onModuleInit() {
        this.startSimulation();
        await this.seedDatabase();
    }

    async seedDatabase() {
        // 1. Seed Users
        const adminEmail = 'admin@smarthelpdesk.com';
        let admin = await this.userRepository.findOne({ where: { email: adminEmail } });
        if (!admin) {
            admin = this.userRepository.create({
                email: adminEmail,
                name: 'System Admin',
                role: UserRole.ADMIN,
                passwordHash: 'hashed_secret' // In real app, restart bcrypt
            });
            await this.userRepository.save(admin);
        }

        const agentEmail = 'agent@smarthelpdesk.com';
        let agent = await this.userRepository.findOne({ where: { email: agentEmail } });
        if (!agent) {
            agent = this.userRepository.create({
                email: agentEmail,
                name: 'Support Agent 01',
                role: UserRole.AGENT,
            });
            await this.userRepository.save(agent);
        }

        // 2. Seed Tickets
        const existingTickets = await this.ticketRepository.count();
        if (existingTickets < 5) {
            const tickets = [
                { title: 'VPN Connection Dropping', description: 'My VPN drops every 5 minutes.', priority: TicketPriority.HIGH, category: 'Network', aiConfidence: 0.88, sentiment: 0.2 },
                { title: 'Screen flickering', description: 'Monitor flickers when HDMI is plugged in.', priority: TicketPriority.LOW, category: 'Hardware', aiConfidence: 0.92, sentiment: 0.5 },
                { title: 'Access Denied to HR Portal', description: 'I cannot log in to Workday.', priority: TicketPriority.MEDIUM, category: 'Access', aiConfidence: 0.75, sentiment: 0.1 },
                { title: 'Printer Out of Paper', description: 'Main hall printer needs paper.', priority: TicketPriority.LOW, category: 'Hardware', aiConfidence: 0.99, sentiment: 0.6 },
                { title: 'Phishing Email Suspicion', description: 'Received strange email from CEO.', priority: TicketPriority.CRITICAL, category: 'Security', aiConfidence: 0.95, sentiment: 0.05 },
            ];

            for (const t of tickets) {
                const ticket = this.ticketRepository.create({
                    title: t.title,
                    description: t.description,
                    priority: t.priority,
                    category: t.category,
                    status: TicketStatus.OPEN,
                    user: agent, // Assign to agent for demo view
                    aiConfidenceScore: t.aiConfidence,
                    sentimentScore: t.sentiment,
                    aiPrediction: JSON.stringify({ analysis: 'Automated Triage' })
                });
                await this.ticketRepository.save(ticket);
            }
        }

        // 3. Seed Knowledge Base
        const existingDocs = await this.knowledgeRepository.count();
        if (existingDocs === 0) {
            const docs = [
                { title: 'VPN Troubleshooting Guide', content: 'Ensure GlobalProtect is updated...', category: 'Network', views: 152 },
                { title: 'Password Reset Policy', content: 'Passwords must be 12 chars...', category: 'Security', views: 890 },
                { title: 'Setting up Outlook Mobile', content: 'Download the app and scan QR...', category: 'Mobile', views: 430 },
            ];
            for (const d of docs) {
                const doc = this.knowledgeRepository.create({
                    title: d.title,
                    content: d.content,
                    tags: [d.category.toLowerCase()],
                    views: d.views,
                    helpfulCount: Math.floor(d.views * 0.1)
                });
                await this.knowledgeRepository.save(doc);
            }
        }

        return { success: true, message: 'Database seeded successfully' };
    }



    private startSimulation() {
        // Simulate activity every 3-8 seconds
        setInterval(() => {
            const event = this.generateRandomEvent();
            this.eventsGateway.server.emit('dashboardEvent', event);
        }, 5000);
    }

    private generateRandomEvent() {
        const types = ['info', 'warning', 'success', 'error'];
        const type = types[Math.floor(Math.random() * types.length)];

        let message = '';
        switch (type) {
            case 'info':
                message = `User login: ${this.getRandomUser()}`;
                break;
            case 'warning':
                message = `High CPU usage detected on Server-${Math.floor(Math.random() * 10)}`;
                break;
            case 'success':
                message = `Ticket #${Math.floor(Math.random() * 1000)} resolved automatically`;
                break;
            case 'error':
                message = `Connection timeout: Database Node ${Math.floor(Math.random() * 5)}`;
                break;
        }

        const locations = ['New York (US-East)', 'San Francisco (US-West)', 'London (EU-West)', 'Berlin (EU-Central)', 'Singapore (APAC)', 'Tokyo (JP-East)', 'Sydney (AU-East)', 'Sao Paulo (SA-East)'];
        const location = locations[Math.floor(Math.random() * locations.length)];

        return {
            id: Date.now(),
            type,
            message,
            location,
            timestamp: new Date()
        };
    }

    private getRandomUser() {
        const users = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
        return users[Math.floor(Math.random() * users.length)];
    }
}
