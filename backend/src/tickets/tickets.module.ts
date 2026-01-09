import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ticket } from './ticket.entity';
import { Comment } from './comment.entity';
import { TicketsService } from './tickets.service';
import { TicketsController } from './tickets.controller';
import { UsersModule } from '../users/users.module';
import { AIModule } from '../ai/ai.module';
import { EventsModule } from '../gateway/events.module';

@Module({
    imports: [TypeOrmModule.forFeature([Ticket, Comment]), UsersModule, forwardRef(() => AIModule), forwardRef(() => EventsModule)],
    controllers: [TicketsController],
    providers: [TicketsService],
    exports: [TicketsService],
})
export class TicketsModule { }
