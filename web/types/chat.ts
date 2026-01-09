export interface Conversation {
    id: string;
    userId: string;
    messages: Message[];
}

export interface Message {
    id: string;
    content: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}
