import { Test, TestingModule } from '@nestjs/testing';
import { AIService } from './ai.service';
import { TicketPriority } from '../tickets/ticket.entity';

describe('AIService', () => {
    let service: AIService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [AIService],
        }).compile();

        service = module.get<AIService>(AIService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('analyzeRequest', () => {
        // 1. Greeting Intent
        it('should identify greetings and return high confidence response', async () => {
            const result = await service.analyzeRequest('Hello there');
            expect(result.confidence).toBe(0.99);
            expect(result.suggestedResponse).toContain('Hello! I am your AI IT Assistant');
            expect(result.priority).toBe(TicketPriority.LOW);
        });

        // 2. Help Intent
        it('should identify help requests', async () => {
            const result = await service.analyzeRequest('help');
            expect(result.confidence).toBe(0.99);
            expect(result.suggestedResponse).toContain('I can help with');
        });

        // 3. Identity Intent
        it('should answer "who are you"', async () => {
            const result = await service.analyzeRequest('who are you?');
            expect(result.confidence).toBe(0.99);
            expect(result.suggestedResponse).toContain('AI-powered Smart Helpdesk assistant');
        });

        // 4. Ticket/Knowledge Base Intent (Existing Logic)
        it('should identify printer issues as Medium priority', async () => {
            const result = await service.analyzeRequest('The printer is jammed again');
            expect(result.category).toBe('Hardware');
            expect(result.priority).toBe(TicketPriority.MEDIUM);
            expect(result.confidence).toBe(0.85);
        });

        // 5. Critical Network Issue
        it('should identify network outages as Critical', async () => {
            const result = await service.analyzeRequest('The entire wifi network is down');
            expect(result.category).toBe('Network');
            expect(result.priority).toBe(TicketPriority.CRITICAL);
            expect(result.confidence).toBe(0.90);
        });
    });
});
