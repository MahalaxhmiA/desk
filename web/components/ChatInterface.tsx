"use client";

import { useState } from 'react';
import { Send, User, Bot, MessageCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
    id: string;
    role: 'user' | 'bot';
    content: string;
    timestamp: Date;
}

export function ChatInterface() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'bot',
            content: 'Hello! I am your AI IT Assistant. How can I help you today?',
            timestamp: new Date(),
        },
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            // Updated to point to correct backend port 3001
            const response = await fetch('http://localhost:3001/tickets/chat-assist', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // 'Authorization': `Bearer ${token}` // TODO: Add Auth
                },
                body: JSON.stringify({ message: userMsg.content, userId: 'demo-user-123' }) // Hardcoded user for demo
            });

            if (response.ok) {
                const data = await response.json();
                if (data.reply) {
                    setMessages((prev) => [
                        ...prev,
                        {
                            id: Date.now().toString() + '_bot',
                            role: 'bot',
                            content: data.reply,
                            timestamp: new Date(),
                        },
                    ]);
                }
            } else {
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now().toString() + '_err',
                        role: 'bot',
                        content: 'My brain is offline (API Error).',
                        timestamp: new Date(),
                    },
                ]);
            }
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now().toString() + '_err',
                    role: 'bot',
                    content: 'Connection failed. Is the backend running on port 3001?',
                    timestamp: new Date(),
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
            {/* Chat Window */}
            {isOpen && (
                <div className="flex flex-col h-[500px] w-[350px] glass-card rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-200">
                    {/* Header */}
                    <div className="bg-white/5 backdrop-blur-xl p-4 border-b border-glass-border flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Bot className="w-5 h-5 text-primary" />
                            <div>
                                <h3 className="font-medium text-sm text-white">IT Assistant</h3>
                                <p className="text-[10px] text-zinc-400">Online | AI Powered</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white transition-colors">
                            <X size={18} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-transparent scrollbar-hide">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={cn(
                                    "flex gap-3 max-w-[85%]",
                                    msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                                )}
                            >
                                <div className={cn(
                                    "w-7 h-7 rounded-full flex items-center justify-center shrink-0 border border-white/10",
                                    msg.role === 'user' ? "bg-primary/20 text-primary" : "bg-zinc-800 text-zinc-300"
                                )}>
                                    {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                                </div>
                                <div className={cn(
                                    "p-3 rounded-2xl text-xs leading-relaxed",
                                    msg.role === 'user'
                                        ? "bg-primary text-black font-medium rounded-tr-none shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                                        : "bg-white/5 border border-white/10 text-zinc-200 rounded-tl-none"
                                )}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex gap-3 max-w-[85%]">
                                <div className="w-7 h-7 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-white/10">
                                    <Bot size={12} className="text-zinc-300" />
                                </div>
                                <div className="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-tl-none text-xs text-zinc-500 animate-pulse">
                                    Analyzing request...
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="p-3 border-t border-glass-border bg-white/5 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            autoFocus
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                            placeholder="Type a message..."
                            className="flex-1 px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-primary/50"
                        />
                        <button
                            onClick={sendMessage}
                            disabled={isLoading}
                            className="bg-primary hover:bg-blue-600 text-black p-2 rounded-lg transition-colors disabled:opacity-50 shadow-lg shadow-blue-900/20"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            )}

            {/* Floating Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "h-14 w-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110",
                    isOpen ? "bg-slate-700 text-white rotate-90" : "bg-blue-600 text-white hover:bg-blue-700"
                )}
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </button>
        </div>
    );
}
