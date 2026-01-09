import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TicketsModule } from './tickets/tickets.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AIModule } from './ai/ai.module';
import { EventsModule } from './gateway/events.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { SimulationModule } from './simulation/simulation.module';
import { KnowledgeModule } from './knowledge/knowledge.module';
import { Ticket } from './tickets/ticket.entity';
import { User } from './users/user.entity';
import { Comment } from './tickets/comment.entity';
import { KnowledgeArticle } from './knowledge/knowledge.entity';
import { Conversation } from './ai/conversation.entity';
import { SystemLog } from './simulation/system-log.entity';
import { AutomationResult } from './simulation/automation-result.entity';
import { Feedback } from './simulation/feedback.entity';
import { IncidentTimeline } from './simulation/incident-timeline.entity';
import { DeviceInventory } from './simulation/device-inventory.entity';
import { AutomationRule } from './simulation/automation-rule.entity';
import { AdminLog } from './simulation/admin-log.entity';
import { TechnicianPerformance } from './simulation/technician-performance.entity';
import { TrainingData } from './simulation/training-data.entity';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                type: (config.get<'postgres' | 'sqlite'>('DB_TYPE') || 'sqlite') as any,
                host: config.get<string>('DB_HOST'),
                port: config.get<number>('DB_PORT'),
                username: config.get<string>('DB_USER'),
                password: config.get<string>('DB_PASSWORD'),
                database: config.get<string>('DB_NAME') || 'helpdesk.db',
                entities: [
                    User,
                    Ticket,
                    Comment,
                    KnowledgeArticle,
                    Conversation,
                    SystemLog,
                    AutomationResult,
                    Feedback,
                    IncidentTimeline,
                    DeviceInventory,
                    AutomationRule,
                    AdminLog,
                    TechnicianPerformance,
                    TrainingData
                ],
                synchronize: config.get<string>('NODE_ENV') !== 'production',
            }),
        }),
        ConfigModule.forRoot({ isGlobal: true }),
        UsersModule,
        AuthModule,
        TicketsModule,
        AIModule,
        EventsModule,
        AnalyticsModule,
        SimulationModule,
        KnowledgeModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
