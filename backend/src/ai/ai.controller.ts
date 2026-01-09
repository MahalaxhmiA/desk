import { Controller, Post, Body, Inject, forwardRef } from '@nestjs/common';
import { AIService } from './ai.service';
import { TicketsService } from '../tickets/tickets.service';

@Controller('ai')
export class AIController {
    constructor(
        private readonly aiService: AIService,
        @Inject(forwardRef(() => TicketsService))
        private readonly ticketsService: TicketsService
    ) { }

    @Post('chat')
    async chat(@Body('message') message: string) {
        // Use a guest account for public chat
        const result = await this.ticketsService.chatAssist(message, 'guest@smarthelpdesk.com');

        // Map to expected format
        return {
            suggestedResponse: result.reply,
            ticketId: result.id || null,
            analysis: result.analysis || null
        };
    }
}
