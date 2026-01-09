import { Module, forwardRef } from '@nestjs/common';
import { EventsGateway } from './events.gateway';
import { AIModule } from '../ai/ai.module';
import { TicketsModule } from '../tickets/tickets.module';

@Module({
    imports: [AIModule, forwardRef(() => TicketsModule)],
    providers: [EventsGateway],
    exports: [EventsGateway],
})
export class EventsModule { }
