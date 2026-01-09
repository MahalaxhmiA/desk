import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AIService } from './ai.service';
import { AIController } from './ai.controller';
import { TicketsModule } from '../tickets/tickets.module';
import { Conversation } from './conversation.entity';
import { KnowledgeModule } from '../knowledge/knowledge.module';
import { ChatGateway } from './chat.gateway';
import { TrainingData } from '../simulation/training-data.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Conversation, TrainingData]),
        forwardRef(() => TicketsModule),
        KnowledgeModule
    ],
    controllers: [AIController],
    providers: [AIService, ChatGateway],
    exports: [AIService],
})
export class AIModule { }
