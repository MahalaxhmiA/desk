import { Injectable, Inject, forwardRef, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket, TicketStatus, TicketPriority } from './ticket.entity';
import { Comment } from './comment.entity';
import { User, UserRole } from '../users/user.entity';
import { UsersService } from '../users/users.service';
import { AIService } from '../ai/ai.service';
import { EventsGateway } from '../gateway/events.gateway';

@Injectable()
export class TicketsService {
    constructor(
        @InjectRepository(Ticket)
        private ticketsRepository: Repository<Ticket>,
        @InjectRepository(Comment)
        private commentsRepository: Repository<Comment>,
        private usersService: UsersService,
        @Inject(forwardRef(() => AIService))
        private aiService: AIService,
        @Inject(forwardRef(() => EventsGateway))
        private eventsGateway: EventsGateway,
    ) { }

    async create(createTicketDto: any, userEmail: string): Promise<Ticket> {
        let user = await this.usersService.findOneByEmail(userEmail);
        if (!user) {
            user = await this.usersService.create({ email: userEmail, role: UserRole.USER, name: 'Demo User' });
        }

        // Check AI Analysis
        const analysis = await this.aiService.analyzeRequest(createTicketDto.description);

        // Calculate SLA
        const impactHours = {
            [TicketPriority.LOW]: 48,
            [TicketPriority.MEDIUM]: 24,
            [TicketPriority.HIGH]: 8,
            [TicketPriority.CRITICAL]: 4
        };
        const hours = impactHours[analysis.priority] || 24;
        const slaDeadline = new Date();
        slaDeadline.setHours(slaDeadline.getHours() + hours);

        const ticket = this.ticketsRepository.create({
            title: createTicketDto.title,
            description: createTicketDto.description,
            user,
            status: TicketStatus.OPEN,
            priority: analysis.priority,
            category: analysis.category,
            slaDeadline,
            aiConfidenceScore: analysis.confidence,
            aiPrediction: JSON.stringify({
                suggestedResponse: analysis.suggestedResponse,
                sentiment: analysis.sentiment || 'neutral'
            }),
        } as Ticket);

        const savedTicket = await this.ticketsRepository.save(ticket);
        this.eventsGateway.emitTicketCreated(savedTicket);
        return savedTicket;
    }

    async findAllByEmail(email: string): Promise<Ticket[]> {
        const user = await this.usersService.findOneByEmail(email);
        if (!user) return [];
        return this.findAll(user);
    }

    async chatAssist(message: string, userEmail: string): Promise<any> {
        const analysis = await this.aiService.analyzeRequest(message);

        // If high confidence, return answer without ticket (Zero-Ticket Support)
        if (analysis.confidence > 0.90) {
            return {
                reply: analysis.suggestedResponse,
                isTicketCreated: false,
                analysis,
            };
        }

        // Otherwise create ticket automatically
        const ticket = await this.create({
            title: `Chat Request: ${message.substring(0, 30)}...`,
            description: message,
        }, userEmail);

        return {
            id: ticket.id,
            reply: `I've created a ticket #${ticket.id.substring(0, 8)} for you. Priority: ${ticket.priority}`,
            isTicketCreated: true,
            ticket
        };
    }

    async findAll(user: User): Promise<Ticket[]> {
        if (user.role === UserRole.AGENT || user.role === UserRole.ADMIN) {
            return this.ticketsRepository.find({
                relations: ['user', 'assignedAgent'],
                order: { priority: 'DESC', createdAt: 'DESC' }
            });
        }
        return this.ticketsRepository.find({
            where: { user: { id: user.id } },
            relations: ['user', 'assignedAgent'],
            order: { createdAt: 'DESC' }
        });
    }

    async findOne(id: string): Promise<Ticket | null> {
        return this.ticketsRepository.findOne({
            where: { id },
            relations: ['user', 'assignedAgent', 'comments', 'comments.user'],
            order: {
                comments: {
                    createdAt: 'DESC'
                }
            }
        });
    }

    async addComment(ticketId: string, content: string, userEmail: string): Promise<Comment> {
        const ticket = await this.findOne(ticketId);
        if (!ticket) throw new NotFoundException('Ticket not found');

        const user = await this.usersService.findOneByEmail(userEmail);

        const comment = this.commentsRepository.create({
            content,
            ticket,
            user,
            isInternal: false // Default to public
        });

        return this.commentsRepository.save(comment);
    }

    async updateStatus(id: string, status: TicketStatus): Promise<Ticket> {
        await this.ticketsRepository.update(id, { status });
        const ticket = await this.findOne(id);
        if (!ticket) throw new NotFoundException('Ticket not found');
        return ticket;
    }
}
