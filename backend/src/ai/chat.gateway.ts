import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    MessageBody,
    ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Inject, forwardRef } from '@nestjs/common';
import { TicketsService } from '../tickets/tickets.service';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
    namespace: 'chat'
})
export class ChatGateway {
    @WebSocketServer()
    server: Server;

    constructor(
        @Inject(forwardRef(() => TicketsService))
        private ticketsService: TicketsService
    ) { }

    @SubscribeMessage('message')
    async handleMessage(
        @MessageBody() data: { message: string, userId?: string },
        @ConnectedSocket() client: Socket,
    ) {
        // Imitate typing delay
        client.emit('typing', { isTyping: true });

        // Process message
        const userEmail = data.userId || 'guest@smarthelpdesk.com';
        const result = await this.ticketsService.chatAssist(data.message, userEmail);

        // Simulate a small delay for "thinking"
        setTimeout(() => {
            client.emit('typing', { isTyping: false });
            client.emit('response', {
                role: 'assistant',
                content: result.reply,
                ticketId: result.id,
                analysis: result.analysis
            });
        }, 1500);
    }
}
