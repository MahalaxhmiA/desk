import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    MessageBody,
    OnGatewayConnection,
    OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Inject, forwardRef } from '@nestjs/common';
import { Server } from 'socket.io';
import { AIService } from '../ai/ai.service';
import { TicketsService } from '../tickets/tickets.service';
import { TicketPriority } from '../tickets/ticket.entity';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    constructor(
        private aiService: AIService,
        @Inject(forwardRef(() => TicketsService))
        private ticketsService: TicketsService
    ) { }

    handleConnection(client: any) {
        console.log(`Client connected: ${client.id}`);
    }

    handleDisconnect(client: any) {
        console.log(`Client disconnected: ${client.id}`);
    }

    @SubscribeMessage('message')
    async handleMessage(@MessageBody() data: { userId: string, content: string }) {
        const start = Date.now();
        console.log('Received message:', data);

        try {
            // 1. Log user message (Fire & Forget - Don't await)
            this.aiService.logConversation(data.userId || 'guest', data.content, 'user')
                .catch(e => console.error('Failed to log user msg:', e));

            // 2. Get AI Analysis/Response
            const analysis = await this.aiService.analyzeRequest(data.content, data.userId || 'guest');

            let createdTicketId = undefined;

            // 3. Handle Actions (Agentic Capability)
            if (analysis.action && analysis.action.type === 'CREATE_TICKET') {
                try {
                    const payload = analysis.action.payload as any; // { title, priority }
                    const ticket = await this.ticketsService.create({
                        title: payload.title,
                        description: `[AI Generated] based on chat: "${data.content}"`,
                        priority: payload.priority
                    }, data.userId || 'guest@company.com');
                    createdTicketId = ticket.id;

                    // Append info to response
                    analysis.suggestedResponse += ` I've filed ticket #${ticket.id.toString().substring(0, 8)} for you.`;
                } catch (err) {
                    console.error('Failed to auto-create ticket:', err);
                    analysis.suggestedResponse += ` (Note: Failed to auto-create ticket due to system error)`;
                }
            }

            // 4. Log AI response (Fire & Forget)
            this.aiService.logConversation(data.userId || 'guest', analysis.suggestedResponse, 'ai', analysis.sentiment)
                .catch(e => console.error('Failed to log AI msg:', e));

            // 5. Send back to client
            this.server.emit('response', {
                content: analysis.suggestedResponse,
                ticketId: createdTicketId, // Real ticket ID
                sentiment: analysis.sentiment,
                action: analysis.action
            });

            console.log(`Total Request Latency: ${Date.now() - start}ms`);

        } catch (error) {
            console.error('CRITICAL ERROR processing message:', error);
            this.server.emit('response', {
                content: "I'm experiencing a critical system failure. Please check backend logs.",
                sentiment: "neutral"
            });
        }
    }

    emitTicketCreated(ticket: any) {
        this.server.emit('ticketCreated', ticket);
    }
}
