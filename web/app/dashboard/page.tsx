'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BarChart3, Clock, CheckCircle, AlertCircle, Activity, Users, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';

interface DashboardStats {
    totalTickets: number;
    activeTickets: number;
    resolvedTickets: number;
    avgResponseTime: string; // e.g., "12m"
    customerSatisfaction: number; // 0-5
}

interface DashboardEvent {
    id: number;
    type: 'info' | 'warning' | 'success' | 'error';
    message: string;
    timestamp: string;
}

export default function Dashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [recentActivity, setRecentActivity] = useState<DashboardEvent[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('http://localhost:3001/api/analytics/summary');
                if (res.ok) {
                    const data = await res.json();
                    setStats(data);
                } else {
                    // Fallback mock data if backend fails or returns empty
                    setStats({
                        totalTickets: 124,
                        activeTickets: 18,
                        resolvedTickets: 106,
                        avgResponseTime: '14m',
                        customerSatisfaction: 4.8
                    });
                }
            } catch (err) {
                console.error("Failed to fetch stats", err);
                // Fallback mock data
                setStats({
                    totalTickets: 124,
                    activeTickets: 18,
                    resolvedTickets: 106,
                    avgResponseTime: '14m',
                    customerSatisfaction: 4.8
                });
            } finally {
                setLoading(false);
            }
        };


        fetchStats();

        // Connect to WebSocket
        const socket = io('http://localhost:3001');

        socket.on('connect', () => {
            console.log('Connected to Dashboard WS');
        });

        socket.on('dashboardEvent', (event: DashboardEvent) => {
            setRecentActivity(prev => [event, ...prev].slice(0, 5));
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <div className="relative z-10">
            {/* Ambient Background Glow (Optional, local to content) */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full mix-blend-screen -z-10" />

            <div className="">
                <header className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                            <ArrowLeft className="h-6 w-6" />
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold text-[var(--text-main)] tracking-tight">System Dashboard</h1>
                            <p className="text-[var(--text-muted)] mt-1">Real-time overview of helpdesk performance</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/tickets/create"
                            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                        >
                            <Plus size={18} />
                            Raise Ticket
                        </Link>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                            </span>
                            Live Updates
                        </div>
                    </div>
                </header>

                {loading ? (
                    <div className="flex items-center justify-center h-[60vh]">
                        <div className="relative flex h-12 w-12">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-20"></span>
                            <span className="relative inline-flex rounded-full h-12 w-12 bg-primary/10 border border-primary/30"></span>
                        </div>
                    </div>
                ) : (
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        <motion.div variants={item} className="glass-card p-6 rounded-2xl relative overflow-hidden group border border-[var(--glass-border)] bg-[var(--surface)]/50">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Activity className="h-24 w-24 text-primary" />
                            </div>
                            <div className="flex items-center gap-3 mb-4 text-[var(--text-muted)]">
                                <BarChart3 className="h-5 w-5" />
                                <span className="text-sm font-medium">Total Tickets</span>
                            </div>
                            <div className="text-4xl font-bold text-[var(--text-main)] mb-2">{stats?.totalTickets}</div>
                            <div className="text-sm text-green-400 flex items-center gap-1">
                                <span>+12%</span>
                                <span className="text-[var(--text-muted)]">from last week</span>
                            </div>
                        </motion.div>

                        <motion.div variants={item} className="glass-card p-6 rounded-2xl relative overflow-hidden group border border-[var(--glass-border)] bg-[var(--surface)]/50">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <AlertCircle className="h-24 w-24 text-orange-500" />
                            </div>
                            <div className="flex items-center gap-3 mb-4 text-[var(--text-muted)]">
                                <AlertCircle className="h-5 w-5" />
                                <span className="text-sm font-medium">Active Issues</span>
                            </div>
                            <div className="text-4xl font-bold text-[var(--text-main)] mb-2">{stats?.activeTickets}</div>
                            <div className="text-sm text-orange-400 flex items-center gap-1">
                                <span>5 Critical</span>
                                <span className="text-[var(--text-muted)]">requiring attention</span>
                            </div>
                        </motion.div>

                        <motion.div variants={item} className="glass-card p-6 rounded-2xl relative overflow-hidden group border border-[var(--glass-border)] bg-[var(--surface)]/50">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <CheckCircle className="h-24 w-24 text-green-500" />
                            </div>
                            <div className="flex items-center gap-3 mb-4 text-[var(--text-muted)]">
                                <CheckCircle className="h-5 w-5" />
                                <span className="text-sm font-medium">Resolved Today</span>
                            </div>
                            <div className="text-4xl font-bold text-[var(--text-main)] mb-2">{stats?.resolvedTickets}</div>
                            <div className="text-sm text-green-400 flex items-center gap-1">
                                <span>98%</span>
                                <span className="text-[var(--text-muted)]">completion rate</span>
                            </div>
                        </motion.div>

                        <motion.div variants={item} className="glass-card p-6 rounded-2xl relative overflow-hidden group border border-[var(--glass-border)] bg-[var(--surface)]/50">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Clock className="h-24 w-24 text-blue-500" />
                            </div>
                            <div className="flex items-center gap-3 mb-4 text-[var(--text-muted)]">
                                <Clock className="h-5 w-5" />
                                <span className="text-sm font-medium">Avg Response</span>
                            </div>
                            <div className="text-4xl font-bold text-[var(--text-main)] mb-2">{stats?.avgResponseTime}</div>
                            <div className="text-sm text-green-400 flex items-center gap-1">
                                <span>-2m</span>
                                <span className="text-[var(--text-muted)]">faster than avg</span>
                            </div>
                        </motion.div>

                        {/* Recent Activity Section */}
                        <div className="md:col-span-2 lg:col-span-4 mt-6">
                            <h2 className="text-xl font-bold text-[var(--text-main)] mb-6">Live System Activity</h2>
                            <div className="space-y-4">
                                <AnimatePresence initial={false}>
                                    {recentActivity.length === 0 ? (
                                        <div className="text-[var(--text-muted)] text-center py-4">Waiting for live events...</div>
                                    ) : (
                                        recentActivity.map((event) => (
                                            <motion.div
                                                key={event.id}
                                                initial={{ opacity: 0, x: -20, height: 0 }}
                                                animate={{ opacity: 1, x: 0, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="glass-card p-4 rounded-xl flex items-center justify-between hover:bg-[var(--surface)] transition-colors cursor-pointer border border-[var(--glass-border)] bg-[var(--surface)]/50"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center ${event.type === 'warning' || event.type === 'error' ? 'bg-orange-500/10 text-orange-500' :
                                                        event.type === 'info' ? 'bg-blue-500/10 text-blue-500' :
                                                            'bg-green-500/10 text-green-500'
                                                        }`}>
                                                        {event.type === 'warning' || event.type === 'error' ? <AlertCircle className="h-5 w-5" /> :
                                                            event.type === 'info' ? <Users className="h-5 w-5" /> :
                                                                <CheckCircle className="h-5 w-5" />}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-medium text-[var(--text-main)]">
                                                            {event.message}
                                                        </div>
                                                        <div className="text-xs text-[var(--text-muted)]">
                                                            {new Date(event.timestamp).toLocaleTimeString()}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-xs font-mono text-[var(--text-muted)] hidden sm:block">ID: {event.id.toString().slice(-4)}</div>
                                            </motion.div>
                                        ))
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                    </motion.div>
                )}
            </div>
        </div>
    );
}
