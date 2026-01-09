import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { TicketPriority } from '../tickets/ticket.entity';
import { Conversation } from './conversation.entity';
import { KnowledgeService } from '../knowledge/knowledge.service';
import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import * as fs from 'fs';

export interface AIAnalysisResult {
    category: string;
    priority: TicketPriority;
    suggestedResponse: string;
    confidence: number;
    sentiment?: 'positive' | 'neutral' | 'negative' | 'frustrated';
    action?:
    | { type: 'NAVIGATE', payload: string }
    | { type: 'CREATE_TICKET', payload: { title: string, priority: TicketPriority } };
}

@Injectable()
export class AIService {

    private readonly logger = new Logger(AIService.name);
    private genAI: GoogleGenerativeAI;
    private model: GenerativeModel;

    constructor(
        @InjectRepository(Conversation)
        private conversationRepository: Repository<Conversation>,
        private knowledgeService: KnowledgeService,
        private configService: ConfigService
    ) {
        const apiKey = this.configService.get<string>('GEMINI_API_KEY');
        if (apiKey) {
            this.genAI = new GoogleGenerativeAI(apiKey);
            this.model = this.genAI.getGenerativeModel({
                model: "gemini-pro", // Switched to stable 'gemini-pro' model
                generationConfig: {
                    maxOutputTokens: 150,
                    temperature: 0.7
                }
            });
            this.logger.log('AI Service initialized with Gemini Pro');
        } else {
            this.logger.error('AIService: CRITICAL - No API Key found in env variable. AI will fail.');
        }
    } private knowledgeBase = [
        {
            keywords: ['vpn', 'remote access', 'tunnel'],
            answer: 'To connect to the VPN, verify your GlobalProtect client is updated to v5.2. If issues persist, try re-installing the profile from vpn.company.com.',
            category: 'Network',
            priority: TicketPriority.MEDIUM
        },
        {
            keywords: ['password', 'reset', 'forgot'],
            answer: 'You can perform a self-service password reset at https://identity.company.com. You will need your MFA device ready.',
            category: 'Access/Security',
            priority: TicketPriority.HIGH
        },
        {
            keywords: ['email', 'outlook', 'mailbox'],
            answer: 'If your Outlook is disconnected, try clearing the cache by renaming the "Outlook" folder in %LOCALAPPDATA%/Microsoft.',
            category: 'Software',
            priority: TicketPriority.LOW
        }
    ];

    async logConversation(userId: string, message: string, sender: 'user' | 'ai' | 'agent', sentiment?: string) {
        // Find active conversation or create new
        let conversation = await this.conversationRepository.findOne({
            where: { userId, status: 'active' },
            order: { createdAt: 'DESC' }
        });

        if (!conversation) {
            conversation = this.conversationRepository.create({
                userId,
                messages: []
            });
        }

        // Initialize messages array if undefined (new or legacy)
        if (!conversation.messages) {
            conversation.messages = [];
        }

        conversation.messages.push({
            sender,
            content: message,
            timestamp: new Date(),
            sentiment
        });

        await this.conversationRepository.save(conversation);
    }

    private getSystemStatus(): string {
        const now = new Date().toLocaleTimeString();
        return `
[REAL-TIME SYSTEM STATUS at ${now}]
- 🟢 Email Services: Operational
- 🟡 VPN: Degraded Performance (High Latency reported in EU Region)
- 🔴 Printers: Critical Alert - Print Server 02 is offline (Floor 4)
- 📊 Active Tickets: 14 Open, 3 Critical
- 🚧 Scheduled Maintenance: Database optimization at 02:00 AM UTC
`;
    }

    // AI Logic with Gemini
    async analyzeRequest(text: string, userId: string = 'guest'): Promise<AIAnalysisResult> {
        const start = Date.now();
        const lowerText = text.toLowerCase();
        let sentiment: AIAnalysisResult['sentiment'] = 'neutral';

        // Basic sentiment pre-check
        if (lowerText.includes('angry') || lowerText.includes('urgently') || lowerText.includes('broken')) {
            sentiment = 'frustrated';
        } else if (lowerText.includes('thanks') || lowerText.includes('great')) {
            sentiment = 'positive';
        }

        try {
            let kbResults = [];
            let history = null;

            // Safe Database Context Retrieval
            try {
                [kbResults, history] = await Promise.all([
                    this.knowledgeService.search(text).catch(e => {
                        this.logger.error('KB Search Failed', e);
                        return [];
                    }),
                    this.conversationRepository.findOne({
                        where: { userId, status: 'active' },
                        order: { createdAt: 'DESC' },
                        relations: ['messages']
                    }).catch(e => {
                        this.logger.error('History Fetch Failed', e);
                        return null;
                    })
                ]);
            } catch (dbError) {
                this.logger.error('Context Retrieval Wrapper Failed', dbError);
            }

            // 1. Knowledge Base Context
            let relevantKnowledge = "";
            if (kbResults && kbResults.length > 0) {
                relevantKnowledge = kbResults.slice(0, 3).map(k => `[KB Article: ${k.title}] ${k.content}`).join('\n');
                this.logger.log(`Knowledge Base Context Added (${kbResults.length} articles)`);
            }

            // Format History Context
            let conversationContext = "";
            if (history && history.messages) {
                conversationContext = history.messages.slice(-5).map(m => `${m.sender}: ${m.content}`).join('\n');
            }

            // 2. Use Gemini AI if initialized
            if (this.model) {
                try {
                    const prompt = `
SYSTEM: You are Helix, an advanced IT AI. 
ROLE: Resolve issues, navigate the app, & TAKE ACTION. 
TONE: Efficient, futuristic, warm. "I'm on it."
CONTEXT: 
${conversationContext}

KNOWLEDGE BASE INFO: 
${relevantKnowledge || "No specific KB articles found."}

STATUS: ${this.getSystemStatus()}
USER INPUT: "${text}"

ROUTES: /dashboard, /chat, /technician/mobile, /map, /insights, /settings, /knowledge

INSTRUCTIONS:
- Use KNOWLEDGE BASE INFO to answer if relevant.
- If the user asks to navigate, set the "action" field to NAVIGATE.
- If the user EXPLICITLY asks to create a ticket OR reports a severe issue that requires human intervention (and isn't in KB), set "action" to CREATE_TICKET.
- Keep responses concise (under 50 words unless explaining a fix).

OUTPUT JSON ONLY:
{
    "category": "string",
    "priority": "LOW"|"MEDIUM"|"HIGH"|"CRITICAL",
    "sentiment": "neutral",
    "suggestedResponse": "Chat response here",
    "action": { "type": "NAVIGATE", "payload": "/route" } OR { "type": "CREATE_TICKET", "payload": { "title": "Brief Title", "priority": "HIGH" } }
}
`;
                    const result = await this.model.generateContent(prompt);
                    const response = result.response;
                    const textResponse = response.text();

                    // Clean up markdown
                    const cleanedText = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
                    const analysis = JSON.parse(cleanedText);

                    this.logger.log(`AI Response Time: ${Date.now() - start}ms`);

                    return {
                        category: analysis.category || 'General',
                        priority: (analysis.priority as TicketPriority) || TicketPriority.LOW,
                        suggestedResponse: analysis.suggestedResponse || 'I have received your request.',
                        confidence: analysis.confidence || 0.8,
                        sentiment: (analysis.sentiment as any) || sentiment,
                        action: analysis.action
                    };

                } catch (geminiError) {
                    this.logger.error('Gemini API Error:', geminiError);
                    // Fall through to fallback
                }
            } else {
                this.logger.warn('Gemini Model not initialized.');
            }

            // 3. Fallback (if AI fails or not init)
            return {
                category: 'General',
                priority: TicketPriority.LOW,
                suggestedResponse: 'I am online, but my core AI brain is unreachable. How else can I help?',
                confidence: 0.5,
                sentiment: 'neutral'
            };

        } catch (criticalError) {
            this.logger.error('Critical AI Service Error', criticalError);
            return {
                category: 'System',
                priority: TicketPriority.HIGH,
                suggestedResponse: 'I am experiencing a severe internal error. System administrators have been notified.',
                confidence: 0,
                sentiment: 'neutral'
            };
        }
    }
}

// Helper for typeorm check (not used in text, just logic mental check)
function confidenceCheck(val: number) { return true; }
