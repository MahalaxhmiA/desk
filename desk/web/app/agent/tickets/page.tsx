'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, AlertCircle, Clock, Search, Filter, MoreHorizontal, User, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Types matching backend
enum TicketStatus {
    OPEN = 'open',
    PENDING = 'pending',
    RESOLVED = 'resolved',
    CLOSED = 'closed',
}

enum TicketPriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
    CRITICAL = 'critical',
}

interface Ticket {
    id: number;
    title: string;
    description: string;
    status: TicketStatus;
    priority: TicketPriority;
    category: string;
    createdAt: string;
    user: {
        email: string;
        name: string;
    };
    aiPrediction: string;
}

export default function AgentTickets() {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    const fetchTickets = async () => {
        try {
            // In a real app, we would auth as agent. For now, we reuse the endpoint 
            // relying on the backend to just give us tickets (mock auth or shared guest)
            const res = await fetch('http://localhost:3001/api/tickets');
            const data = await res.json();
            // Ensure data is array (backend might mock empty if no user found, 
            // but tickets controller logic currently finds by user email. 
            // We might need to trick it or rely on the fact that we might share session or its a demo)
            if (Array.isArray(data)) {
                setTickets(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: number, status: TicketStatus) => {
        try {
            await fetch(`http://localhost:3001/api/tickets/${id}/status`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            // Optimistic update
            setTickets(prev => prev.map(t => t.id === id ? { ...t, status } : t));
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTickets();
        // Poll for new tickets every 5s for live feel
        const interval = setInterval(fetchTickets, 5000);
        return () => clearInterval(interval);
    }, []);

    const getPriorityColor = (p: TicketPriority) => {
        switch (p) {
            case TicketPriority.CRITICAL: return 'text-red-500 bg-red-500/10 border-red-500/20';
            case TicketPriority.HIGH: return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
            case TicketPriority.MEDIUM: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
            default: return 'text-[var(--text-muted)] bg-[var(--surface)]/50 border-[var(--glass-border)]';
        }
    };

    const getStatusColor = (s: TicketStatus) => {
        switch (s) {
            case TicketStatus.OPEN: return 'text-green-500';
            case TicketStatus.RESOLVED: return 'text-[var(--text-muted)] line-through';
            default: return 'text-[var(--text-muted)]';
        }
    };

    const filteredTickets = tickets.filter(t => {
        if (filter === 'all') return true;
        if (filter === 'open') return t.status === TicketStatus.OPEN;
        if (filter === 'resolved') return t.status === TicketStatus.RESOLVED;
        return true;
    });

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--text-main)] font-sans selection:bg-primary selection:text-primary-foreground relative overflow-hidden flex flex-col">
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-primary/5 blur-[100px] rounded-full mix-blend-screen" />
            </div>

            <header className="z-10 bg-[var(--surface)]/80 backdrop-blur-md border-b border-[var(--glass-border)] px-6 py-4 flex items-center justify-between transition-colors duration-300">
                <div className="flex items-center gap-4">
                    <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-[var(--text-main)]/5 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                        <ArrowLeft className="h-6 w-6" />
                    </Link>
                    <h1 className="text-xl font-bold text-[var(--text-main)] tracking-tight flex items-center gap-2">
                        Agent Workspace
                        <span className="text-xs px-2 py-0.5 rounded bg-[var(--surface)] text-[var(--text-muted)] border border-[var(--glass-border)] font-normal">
                            Inbox
                        </span>
                    </h1>
                </div>
                <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-[var(--text-muted)] uppercase font-mono tracking-wider">Live Feed</span>
                </div>
            </header>

            <main className="flex-1 overflow-hidden flex flex-col max-w-7xl mx-auto w-full p-6">

                {/* Toolbar */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2 bg-[var(--surface)] border border-[var(--glass-border)] rounded-lg p-1">
                        {['all', 'open', 'resolved'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === f ? 'bg-[var(--text-main)] text-[var(--background)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                                    }`}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
                            <input
                                type="text"
                                placeholder="Search tickets..."
                                className="pl-9 pr-4 py-2 bg-[var(--surface)] border border-[var(--glass-border)] rounded-lg text-sm text-[var(--text-main)] focus:outline-none focus:border-primary/50 w-64 placeholder-[var(--text-muted)]"
                            />
                        </div>
                        <button className="p-2 bg-[var(--surface)] border border-[var(--glass-border)] rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface)]/80 transition-colors">
                            <Filter className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Ticket List */}
                <div className="flex-1 overflow-y-auto min-h-0 bg-[var(--surface)]/50 border border-[var(--glass-border)] rounded-xl">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-[var(--background)]/50 text-[var(--text-muted)] text-xs uppercase font-medium tracking-wider sticky top-0 backdrop-blur-md z-10">
                            <tr>
                                <th className="px-6 py-4 border-b border-[var(--glass-border)] w-16">ID</th>
                                <th className="px-6 py-4 border-b border-[var(--glass-border)]">Subject</th>
                                <th className="px-6 py-4 border-b border-[var(--glass-border)]">Requester</th>
                                <th className="px-6 py-4 border-b border-[var(--glass-border)]">Priority</th>
                                <th className="px-6 py-4 border-b border-[var(--glass-border)]">Status</th>
                                <th className="px-6 py-4 border-b border-[var(--glass-border)] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--glass-border)]">
                            <AnimatePresence>
                                {filteredTickets.map((ticket) => (
                                    <motion.tr
                                        key={ticket.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="group hover:bg-[var(--text-main)]/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 font-mono text-xs text-[var(--text-muted)]">
                                            #{ticket.id}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-[var(--text-main)] mb-0.5">{ticket.title}</div>
                                            <div className="text-xs text-[var(--text-muted)] line-clamp-1 max-w-md">{ticket.description}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="h-6 w-6 rounded-full bg-[var(--surface)] border border-[var(--glass-border)] flex items-center justify-center text-[10px] text-[var(--text-muted)]">
                                                    {ticket.user?.name?.[0] || 'U'}
                                                </div>
                                                <span className="text-sm text-[var(--text-muted)]">{ticket.user?.name || 'Unknown'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-bold uppercase border ${getPriorityColor(ticket.priority)}`}>
                                                <AlertCircle className="h-3 w-3" />
                                                {ticket.priority}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-sm font-medium ${getStatusColor(ticket.status)}`}>
                                                {ticket.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {ticket.status !== TicketStatus.RESOLVED && (
                                                    <button
                                                        onClick={() => updateStatus(ticket.id, TicketStatus.RESOLVED)}
                                                        className="p-1.5 rounded-md hover:bg-green-500/10 text-[var(--text-muted)] hover:text-green-500 transition-colors"
                                                        title="Mark Resolved"
                                                    >
                                                        <CheckCircle className="h-4 w-4" />
                                                    </button>
                                                )}
                                                <button className="p-1.5 rounded-md hover:bg-[var(--text-main)]/5 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                    {filteredTickets.length === 0 && !loading && (
                        <div className="flex flex-col items-center justify-center py-20 text-[var(--text-muted)]">
                            <CheckCircle className="h-12 w-12 mb-4 opacity-20" />
                            <p>No tickets found</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
