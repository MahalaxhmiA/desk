import { Module } from '@nestjs/common';
import { SimulationService } from './simulation.service';
import { EventsModule } from '../gateway/events.module';
import { SimulationController } from './simulation.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket } from '../tickets/ticket.entity';
import { User } from '../users/user.entity';
import { KnowledgeArticle } from '../knowledge/knowledge.entity';

@Module({
    imports: [
        EventsModule,
        TypeOrmModule.forFeature([Ticket, User, KnowledgeArticle])
    ],
    controllers: [SimulationController],
    providers: [SimulationService],
})
export class SimulationModule { }
