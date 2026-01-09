'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Activity, Users, Clock, ThumbsUp, TrendingUp, AlertCircle, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function InsightsPage() {
    const router = useRouter();
    const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h');
    const [activeIssue, setActiveIssue] = useState<any>(null);
    const [showAnnouncement, setShowAnnouncement] = useState(false);
    const [showPrediction, setShowPrediction] = useState(false);

    // Mock Data for Charts
    const data = [
        { name: '00:00', tickets: 12, resolved: 10, satisfaction: 4.5 },
        { name: '04:00', tickets: 8, resolved: 12, satisfaction: 4.8 },
        { name: '08:00', tickets: 45, resolved: 30, satisfaction: 4.2 },
        { name: '12:00', tickets: 95, resolved: 45, satisfaction: 3.9 },
        { name: '16:00', tickets: 80, resolved: 70, satisfaction: 4.1 },
        { name: '20:00', tickets: 40, resolved: 35, satisfaction: 4.6 },
        { name: '23:59', tickets: 20, resolved: 22, satisfaction: 4.7 },
    ];

    const trendingIssues = [
        { id: 1, name: 'VPN Connection Failure', count: 42, severity: 'critical', region: 'NA-East' },
        { id: 2, name: 'Outlook Sync Latency', count: 28, severity: 'high', region: 'EU-West' },
        { id: 3, name: 'Printer Config Error', count: 15, severity: 'medium', region: 'APAC' },
    ];

    const handleCreateIncident = () => {
        router.push('/chat');
    };

    const handlePublishAnnouncement = () => {
        alert('Announcement Published Successfully to all 1,204 active users.');
        setShowAnnouncement(false);
    };

    return (
        <div className="space-y-8 relative">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[var(--text-main)] tracking-tight">Insights & Analytics</h1>
                    <p className="text-[var(--text-muted)] mt-1">Deep dive into helpdesk performance and user sentiment.</p>
                </div>
                <div className="flex bg-[var(--surface)] border border-[var(--glass-border)] rounded-lg p-1">
                    {['24h', '7d', '30d'].map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range as any)}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${timeRange === range ? 'bg-[var(--text-main)] text-[var(--background)] shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-2xl relative overflow-hidden bg-[var(--surface)]/50 border border-[var(--glass-border)]">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[var(--text-muted)] text-sm font-medium mb-1">User Satisfaction</p>
                            <h3 className="text-3xl font-bold text-[var(--text-main)]">4.8/5.0</h3>
                            <div className="flex items-center gap-1 text-green-400 text-xs mt-2 font-bold bg-green-400/10 px-2 py-1 rounded w-fit">
                                <TrendingUp size={12} /> +12% vs last week
                            </div>
                        </div>
                        <div className="p-3 bg-primary/10 rounded-xl text-primary">
                            <ThumbsUp size={24} />
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden bg-[var(--surface)]/50 border border-[var(--glass-border)]">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[var(--text-muted)] text-sm font-medium mb-1">Avg Resolution Time</p>
                            <h3 className="text-3xl font-bold text-[var(--text-main)]">14m 32s</h3>
                            <div className="flex items-center gap-1 text-green-400 text-xs mt-2 font-bold bg-green-400/10 px-2 py-1 rounded w-fit">
                                <Clock size={12} /> -2m vs yesterday
                            </div>
                        </div>
                        <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
                            <Clock size={24} />
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden bg-[var(--surface)]/50 border border-[var(--glass-border)]">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[var(--text-muted)] text-sm font-medium mb-1">Active Users</p>
                            <h3 className="text-3xl font-bold text-[var(--text-main)]">1,204</h3>
                            <div className="flex items-center gap-1 text-zinc-500 text-xs mt-2 font-bold bg-zinc-500/10 px-2 py-1 rounded w-fit">
                                <Users size={12} /> Stable
                            </div>
                        </div>
                        <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500">
                            <Users size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Chart Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass-card p-6 rounded-2xl bg-[var(--surface)]/50 border border-[var(--glass-border)]">
                    <h3 className="text-lg font-bold text-[var(--text-main)] mb-6">Ticket Volume vs Resolution</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorTickets" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis stroke="var(--text-muted)" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--glass-border)', color: 'var(--text-main)' }}
                                    itemStyle={{ color: 'var(--text-main)' }}
                                />
                                <Area type="monotone" dataKey="tickets" stroke="var(--primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorTickets)" />
                                <Area type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#colorResolved)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Side Bar Stats */}
                <div className="space-y-6">
                    {/* Helix Prediction */}
                    <div
                        onClick={() => setShowPrediction(true)}
                        className="glass-card p-6 rounded-2xl bg-gradient-to-br from-[var(--surface)] to-primary/10 border border-primary/20 cursor-pointer hover:border-primary/50 transition-all group"
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <span className="bg-primary/20 text-primary p-1 rounded-lg"><Activity size={16} /></span>
                            <h3 className="text-sm font-bold text-[var(--text-main)] uppercase tracking-wider">Helix AI Prediction</h3>
                        </div>
                        <p className="text-2xl font-bold text-[var(--text-main)] mb-1">Incoming Spike</p>
                        <p className="text-xs text-[var(--text-muted)] mb-4">Predicted 45% increase in VPN-related tickets in the next 2 hours based on network logs.</p>
                        <div className="flex items-center text-xs font-bold text-primary group-hover:underline">
                            View Analysis <ArrowUpRight size={12} className="ml-1" />
                        </div>
                    </div>

                    {/* Trending Issues List */}
                    <div className="glass-card p-6 rounded-2xl bg-[var(--surface)]/50 border border-[var(--glass-border)]">
                        <h3 className="text-lg font-bold text-[var(--text-main)] mb-4">Trending Issues</h3>
                        <div className="space-y-3">
                            {trendingIssues.map(issue => (
                                <div
                                    key={issue.id}
                                    onClick={() => setActiveIssue(issue)}
                                    className="p-3 bg-[var(--background)]/50 border border-[var(--glass-border)] rounded-xl hover:bg-[var(--text-main)]/5 cursor-pointer transition-colors flex justify-between items-center"
                                >
                                    <div>
                                        <div className="text-sm font-bold text-[var(--text-main)]">{issue.name}</div>
                                        <div className="text-xs text-[var(--text-muted)]">{issue.region}</div>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase ${issue.severity === 'critical' ? 'text-red-500 bg-red-500/10' : issue.severity === 'high' ? 'text-orange-500 bg-orange-500/10' : 'text-blue-500 bg-blue-500/10'}`}>
                                            {issue.severity}
                                        </span>
                                        <span className="text-xs text-[var(--text-muted)] mt-1">{issue.count} cases</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => setShowAnnouncement(true)}
                            className="w-full mt-4 py-2 border border-dashed border-[var(--glass-border)] text-[var(--text-muted)] rounded-xl text-xs hover:border-primary hover:text-primary transition-colors hover:bg-primary/5"
                        >
                            + Draft Announcement
                        </button>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {/* Trending Issue Details */}
            {activeIssue && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setActiveIssue(null)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[var(--surface)] border border-[var(--glass-border)] p-6 rounded-2xl max-w-md w-full shadow-2xl relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-xl font-bold text-[var(--text-main)] mb-2">{activeIssue.name}</h3>
                        <div className="flex gap-2 mb-4">
                            <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-500 text-xs font-bold border border-red-500/50 uppercase">{activeIssue.severity} Severity</span>
                            <span className="px-2 py-0.5 rounded-full bg-[var(--background)] text-zinc-500 text-xs font-bold border border-[var(--glass-border)]">{activeIssue.region}</span>
                        </div>
                        <p className="text-[var(--text-muted)] text-sm mb-6 leading-relaxed">
                            This issue has spiked within the last 4 hours. AI analysis suggests a correlation with recent network patch 2.4.1.
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={handleCreateIncident}
                                className="bg-primary text-black font-bold py-2 rounded-lg text-sm hover:bg-blue-400 transition-colors">
                                Create Incident
                            </button>
                            <button className="bg-[var(--background)] text-[var(--text-main)] font-medium py-2 rounded-lg text-sm hover:bg-[var(--glass-border)] border border-[var(--glass-border)] transition-colors">
                                View {activeIssue.count} Tickets
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Draft Announcement Modal */}
            {showAnnouncement && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowAnnouncement(false)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[var(--surface)] border border-[var(--glass-border)] p-6 rounded-2xl max-w-lg w-full shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-xl font-bold text-[var(--text-main)] mb-4">Draft Announcement</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-zinc-500 uppercase">Subject</label>
                                <input type="text" defaultValue="Scheduled Maintenance Alert - VPN Services" className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-lg p-2 text-sm text-[var(--text-main)] mt-1 focus:outline-none focus:border-primary" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-zinc-500 uppercase">Message Body</label>
                                <textarea rows={5} defaultValue={`Attention Team,\n\nPlease be advised that we anticipate potential latency in VPN services tomorrow between 09:00 - 11:00 AM due to scheduled maintenance.\n\nIT Support is monitoring the situation.`}
                                    className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-lg p-2 text-sm text-[var(--text-main)] mt-1 leading-relaxed focus:outline-none focus:border-primary" />
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-6">
                            <button onClick={() => setShowAnnouncement(false)} className="text-zinc-500 hover:text-[var(--text-main)] text-sm font-medium transition-colors">Cancel</button>
                            <button onClick={handlePublishAnnouncement} className="bg-primary text-black font-bold px-4 py-2 rounded-lg text-sm hover:bg-blue-400 transition-colors">Publish Announcement</button>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Prediction Details Modal */}
            {showPrediction && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowPrediction(false)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-[var(--surface)] border border-[var(--glass-border)] p-6 rounded-2xl max-w-lg w-full shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-xl font-bold text-[var(--text-main)] mb-1">Prediction Analysis</h3>
                        <p className="text-zinc-500 text-sm mb-6">Confidence Score: 94%</p>

                        <div className="space-y-4">
                            <div className="p-4 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]">
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm text-[var(--text-muted)]">Historical Pattern Match</span>
                                    <span className="text-sm font-bold text-green-500">98% Match</span>
                                </div>
                                <div className="w-full bg-[var(--glass-border)] h-1.5 rounded-full mt-2">
                                    <div className="bg-green-500 w-[98%] h-full rounded-full"></div>
                                </div>
                            </div>
                            <div className="p-4 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]">
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm text-[var(--text-muted)]">Ticket Velocity</span>
                                    <span className="text-sm font-bold text-yellow-500">+12% / hour</span>
                                </div>
                                <p className="text-xs text-zinc-500 mt-2">Current inflow exceeds standard deviation for this time block.</p>
                            </div>
                        </div>

                        <div className="flex justify-end mt-6">
                            <button onClick={() => setShowPrediction(false)} className="bg-[var(--glass-border)] text-[var(--text-main)] font-medium px-4 py-2 rounded-lg text-sm hover:bg-[var(--glass-border)]/80 transition-colors">Close</button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
