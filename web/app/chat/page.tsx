'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Paperclip, MoreVertical, Search, Trash2, XCircle, CheckCircle, Mic, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import io from 'socket.io-client';
import { useRouter } from 'next/navigation';

interface ChatMessage {
    id: string;
    role: 'user' | 'bot';
    content: string;
    time: string;
    ticketId?: string;
}

export default function ChatPage() {
    const router = useRouter();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isConnected, setIsConnected] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const socketRef = useRef<any>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [showMenu, setShowMenu] = useState(false);

    const initialMessage = {
        id: 'init-1',
        role: 'bot' as const,
        content: 'Helix System Online. Standing by for command.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    useEffect(() => {
        socketRef.current = io('http://localhost:3001');
        socketRef.current.on('connect', () => setIsConnected(true));
        socketRef.current.on('disconnect', () => setIsConnected(false));

        socketRef.current.on('response', (data: any) => {
            setIsTyping(false);
            setMessages((prev) => [...prev, {
                id: Date.now().toString(),
                role: 'bot',
                content: data.content,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                ticketId: data.ticketId
            }]);

            if (data.action && data.action.type === 'NAVIGATE') {
                router.push(data.action.payload);
            }
        });

        setMessages([initialMessage]);

        return () => {
            socketRef.current?.disconnect();
        };
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim() && !selectedFile) return;

        let contentToSend = input;
        if (selectedFile) contentToSend += ` [Attached: ${selectedFile.name}]`;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: contentToSend,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages((prev) => [...prev, userMsg]);
        setIsTyping(true);

        const userName = localStorage.getItem('userName') || 'User';
        socketRef.current?.emit('message', { userId: userName, content: contentToSend });

        setInput('');
        setSelectedFile(null);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSend();
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) setSelectedFile(e.target.files[0]);
    };

    const toggleListening = () => {
        if (isListening) {
            setIsListening(false);
            return;
        }

        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Voice recognition not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
            // Auto-send logic if desired, or let user confirm
            // handleSend(); 
        };

        recognition.start();
    };

    return (
        <div className="flex flex-col h-[calc(100vh-6rem)] relative max-w-5xl mx-auto w-full">
            {/* HUD Header */}
            <div className="flex items-center justify-between px-6 py-4 glass-card rounded-t-2xl border-b border-[var(--glass-border)] mb-1 z-10 mx-2 mt-2 bg-[var(--surface)]/80">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-primary shadow-[0_0_10px_var(--primary)]' : 'bg-red-500'}`}></div>
                        {isConnected && <div className="absolute inset-0 w-3 h-3 rounded-full bg-primary animate-ping opacity-75"></div>}
                    </div>
                    <div>
                        <h2 className="text-sm font-bold tracking-widest text-[var(--text-main)] uppercase font-mono">Helix OS <span className="text-[10px] text-[var(--text-muted)] ml-2">v4.2.1-stable</span></h2>
                        <p className="text-[10px] text-[var(--text-muted)] font-mono">{isConnected ? 'System Connected' : 'Attempting Reconnection...'}</p>
                    </div>
                </div>
                <div className="flex gap-2 relative">
                    <button
                        onClick={() => router.push('/tickets/create')}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-bold hover:bg-primary/20 transition-all mr-2"
                        title="Raise Manual Ticket"
                    >
                        <Plus size={14} /> Raise Ticket
                    </button>
                    <button
                        onClick={() => {
                            if (confirm("Clear conversation history?")) setMessages([initialMessage]);
                        }}
                        className="p-2 hover:bg-[var(--text-main)]/5 rounded-full text-[var(--text-muted)] hover:text-red-500 transition-colors"
                        title="Clear Context"
                    >
                        <Trash2 size={16} />
                    </button>
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className={`p-2 rounded-full transition-colors ${showMenu ? 'bg-primary/20 text-primary' : 'hover:bg-[var(--text-main)]/5 text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                    >
                        <MoreVertical size={16} />
                    </button>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                        {showMenu && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                className="absolute right-0 top-full mt-2 w-48 bg-[var(--surface)] border border-[var(--glass-border)] rounded-xl shadow-xl overflow-hidden z-50 backdrop-blur-xl"
                            >
                                <div className="p-1">
                                    <button onClick={() => setShowMenu(false)} className="w-full text-left px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--text-main)]/5 rounded-lg transition-colors flex items-center gap-2">
                                        <Search size={14} /> Search History
                                    </button>
                                    <button onClick={() => setShowMenu(false)} className="w-full text-left px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--text-main)]/5 rounded-lg transition-colors flex items-center gap-2">
                                        <Paperclip size={14} /> View Attachments
                                    </button>
                                    <div className="h-px bg-[var(--glass-border)] my-1" />
                                    <button onClick={() => {
                                        router.push('/dashboard');
                                        setShowMenu(false);
                                    }} className="w-full text-left px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-2">
                                        <XCircle size={14} /> End Session
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Chat Stream */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide relative z-0 mx-2">
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className="flex flex-col items-center gap-1">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border font-mono text-xs font-bold
                                    ${msg.role === 'bot'
                                        ? 'bg-primary/10 border-primary/30 text-primary shadow-[0_0_15px_rgba(var(--primary),0.2)]'
                                        : 'bg-[var(--surface)] border-[var(--glass-border)] text-[var(--text-muted)]'
                                    }`}>
                                    {msg.role === 'bot' ? 'AI' : 'U'}
                                </div>
                            </div>
                            <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                <div className={`p-4 rounded-xl border backdrop-blur-sm text-sm leading-relaxed shadow-sm
                                    ${msg.role === 'bot'
                                        ? 'bg-[var(--glass-card)] border-transparent text-[var(--text-main)]'
                                        : 'bg-primary/90 border-primary text-primary-foreground font-medium'
                                    }`}>
                                    {msg.content}
                                    {msg.ticketId && (
                                        <div className="mt-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3">
                                            <div className="bg-green-500 text-black p-1 rounded-full"><CheckCircle size={14} /></div>
                                            <div>
                                                <p className="text-green-500 font-bold text-xs uppercase">Ticket Created</p>
                                                <p className="text-[10px] text-[var(--text-muted)] font-mono">ID: #{msg.ticketId.substring(0, 8)}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <span className="text-[10px] text-[var(--text-muted)] font-mono mt-1 opacity-50 px-1">{msg.time}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
                {isTyping && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex w-full justify-start p-2">
                        <div className="flex gap-2 items-center px-4 py-2 bg-[var(--surface)]/50 rounded-xl border border-[var(--glass-border)]">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                            <span className="text-[10px] text-primary font-mono tracking-widest ml-2">PROCESSING</span>
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Access Point */}
            <div className="p-4 mx-2 mb-2 glass-card rounded-b-2xl border-t-0 bg-[var(--background)]">
                <AnimatePresence>
                    {selectedFile && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-center gap-2 px-3 py-1 mb-2 text-xs bg-primary/10 text-primary rounded border border-primary/20 w-fit"
                        >
                            <Paperclip size={12} /> {selectedFile.name}
                            <button onClick={() => setSelectedFile(null)}><XCircle size={12} /></button>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="relative group">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        className="hidden"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="text-[var(--text-muted)] hover:text-primary transition-colors p-1"
                        >
                            <Paperclip size={18} />
                        </button>
                    </div>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={isListening ? "Listening..." : "Enter system command or query..."}
                        className={`w-full bg-[var(--surface)] border border-[var(--glass-border)] rounded-xl py-4 pl-12 pr-24 text-sm text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_rgba(var(--primary),0.1)] transition-all ${isListening ? 'ring-2 ring-red-500/50 animate-pulse' : ''}`}
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <button
                            onClick={toggleListening}
                            className={`p-2 rounded-lg transition-colors ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-[var(--text-muted)] hover:text-primary'}`}
                        >
                            <Mic size={18} />
                        </button>
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() && !selectedFile}
                            className="bg-primary text-primary-foreground p-2 rounded-lg font-bold hover:bg-primary/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
                <div className="flex justify-between items-center mt-2 px-1">
                    <span className="text-[9px] text-[var(--text-muted)] font-mono uppercase">Secure Encrypted Channel // 256-bit</span>
                    <span className="text-[9px] text-[var(--text-muted)] font-mono">Helix AI Ver 2.0</span>
                </div>
            </div>
        </div>
    );
}
