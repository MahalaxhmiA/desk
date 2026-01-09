import { Module } from '@nestjs/common';
import { SimulationService } from './simulation.service';
import { EventsModule } from '../gateway/events.module';
import { SimulationController } from './simulation.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket } from '../tickets/ticket.entity';
import { User } from '../users/user.entity';
import { KnowledgeArticle } from '../knowledge/knowledge.entity';
import { SystemLog } from './system-log.entity';
import { AutomationResult } from './automation-result.entity';
import { Feedback } from './feedback.entity';
import { Conversation } from '../ai/conversation.entity';
import { IncidentTimeline } from './incident-timeline.entity';
import { DeviceInventory } from './device-inventory.entity';
import { AutomationRule } from './automation-rule.entity';
import { AdminLog } from './admin-log.entity';
import { TechnicianPerformance } from './technician-performance.entity';
import { TrainingData } from './training-data.entity';

@Module({
    imports: [
        EventsModule,
        TypeOrmModule.forFeature([
            Ticket,
            User,
            KnowledgeArticle,
            SystemLog,
            AutomationResult,
            Feedback,
            Conversation,
            IncidentTimeline,
            DeviceInventory,
            AutomationRule,
            AdminLog,
            TechnicianPerformance,
            TrainingData
        ])
    ],
    controllers: [SimulationController],
    providers: [SimulationService],
    exports: [SimulationService]
})
export class SimulationModule { }
