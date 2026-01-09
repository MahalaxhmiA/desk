import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ConversationDocument = HydratedDocument<Conversation>;

@Schema({ timestamps: true, collection: 'conversations' })
export class Conversation {
    @Prop({ required: true, index: true })
    userId: string; // UUID of the user

    @Prop({ index: true })
    ticketId: string; // UUID of the linked ticket (if any)

    @Prop({
        type: [{
            sender: { type: String, enum: ['user', 'agent', 'ai', 'system'] },
            content: { type: String },
            timestamp: { type: Date, default: Date.now },
            sentiment: { type: String },
            attachments: [String]
        }]
    })
    messages: {
        sender: string;
        content: string;
        timestamp: Date;
        sentiment?: string;
        attachments?: string[];
    }[];

    @Prop()
    summary: string;

    @Prop({ default: 'active' })
    status: string; // active, closed

    @Prop({ type: Object })
    meta: Record<string, any>; // For extra context
}

export const ConversationSchema = SchemaFactory.createForClass(Conversation);
