'use client';

import { useState, useEffect } from 'react';
import { MapPin, Navigation, User, Clock, CheckCircle, ChevronRight, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function TechnicianMobile() {
    const router = useRouter();
    const [initials, setInitials] = useState('JD');
    const [activeTask, setActiveTask] = useState<string | null>(null);

    const [tasks, setTasks] = useState([
        { id: 'T-101', title: 'Replace Router 4F', loc: 'Floor 4, Server Room B', status: 'In Progress', dist: '0.2 mi' },
        { id: 'T-104', title: 'Workstation Setup', loc: 'Floor 2, Desk 204', status: 'Pending', dist: '0.5 mi' },
        { id: 'T-109', title: 'Printer Maintenance', loc: 'Lobby, Main Hall', status: 'Pending', dist: '1.2 mi' },
    ]);

    useEffect(() => {
        const name = localStorage.getItem('userName');
        if (name) {
            const parts = name.split(' ');
            if (parts.length >= 2) {
                setInitials(`${parts[0][0]}${parts[1][0]}`.toUpperCase());
            } else {
                setInitials(name.substring(0, 2).toUpperCase());
            }
        }
    }, []);

    const handleTaskClick = (taskId: string) => {
        // Toggle status for demo purposes
        setTasks(prev => prev.map(t => {
            if (t.id === taskId) {
                return {
                    ...t,
                    status: t.status === 'Pending' ? 'In Progress' : 'Pending'
                };
            }
            return t;
        }));
        setActiveTask(taskId);
    };

    return (
        <div className="max-w-md mx-auto h-[80vh] bg-black border border-[var(--glass-border)] rounded-[3rem] overflow-hidden relative shadow-2xl flex flex-col ring-8 ring-black">
            {/* Mobile Notch Mockup */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-32 bg-black rounded-b-2xl z-20 border-b border-r border-l border-white/5"></div>

            {/* Header */}
            <div className="bg-[var(--surface)]/80 backdrop-blur-md p-6 pt-12 pb-4 border-b border-[var(--glass-border)] z-10 transition-colors duration-300">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-[var(--text-main)]">My Tasks</h2>
                        <p className="text-xs text-[var(--text-muted)]">{tasks.length} Tickets Assigned Today</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/20">
                        {initials}
                    </div>
                </div>

                {/* Status Card - Clickable for Map */}
                <div
                    onClick={() => router.push('/map')}
                    className="bg-primary p-4 rounded-2xl shadow-lg shadow-blue-500/20 cursor-pointer hover:bg-primary/90 transition-colors active:scale-95 duration-200 group"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-black/20 rounded-full group-hover:bg-black/30 transition-colors">
                            <Navigation size={18} className="text-primary-foreground" />
                        </div>
                        <span className="font-bold text-primary-foreground text-sm">En Route</span>
                    </div>
                    <div className="text-primary-foreground font-bold text-lg">Server Room B</div>
                    <div className="text-primary-foreground/70 text-xs flex justify-between items-center mt-1">
                        <span>ETA: 5 mins • Floor 4</span>
                        <ChevronRight size={16} className="text-primary-foreground/50" />
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[var(--background)] transition-colors duration-300">
                <h3 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider ml-1">Up Next</h3>
                {tasks.map(task => (
                    <div
                        key={task.id}
                        onClick={() => handleTaskClick(task.id)}
                        className={`p-4 rounded-xl border border-[var(--glass-border)] flex items-center justify-between transition-all cursor-pointer hover:border-primary/30 ${task.status === 'In Progress' ? 'bg-[var(--surface)] ring-1 ring-green-500/50' : 'bg-[var(--surface)]/50 hover:bg-[var(--surface)]'}`}
                    >
                        <div className="flex items-start gap-3">
                            <div className={`mt-1 w-2 h-2 rounded-full ${task.status === 'In Progress' ? 'bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]' : 'bg-[var(--text-muted)]'}`} />
                            <div>
                                <h4 className={`font-semibold text-sm ${task.status === 'In Progress' ? 'text-[var(--text-main)]' : 'text-[var(--text-main)]/80'}`}>{task.title}</h4>
                                <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mt-1">
                                    <MapPin size={10} />
                                    {task.loc}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">{task.dist}</span>
                            {task.status === 'Pending' && (
                                <Play size={14} className="text-[var(--text-muted)]" />
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Nav Mockup - Functional */}
            <div className="bg-[var(--surface)] border-t border-[var(--glass-border)] p-4 flex justify-around items-center pb-8 transition-colors duration-300">
                <button className="flex flex-col items-center gap-1 text-primary hover:scale-110 transition-transform p-2">
                    <CheckCircle size={20} />
                </button>
                <button
                    onClick={() => router.push('/map')}
                    className="flex flex-col items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-main)] hover:scale-110 transition-all p-2"
                >
                    <MapPin size={20} />
                </button>
                <button
                    onClick={() => router.push('/settings')}
                    className="flex flex-col items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-main)] hover:scale-110 transition-all p-2"
                >
                    <User size={20} />
                </button>
            </div>
        </div>
    );
}
