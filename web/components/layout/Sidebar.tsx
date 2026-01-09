'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, MessageCircle, Map, PieChart, Settings, ShieldCheck, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

const navItems = [

    { name: 'Live Support', href: '/chat', icon: MessageCircle },
    { name: 'Knowledge', href: '/knowledge', icon: BookOpen },
    { name: 'Technician App', href: '/technician/mobile', icon: ShieldCheck },
    { name: 'Tech Map', href: '/map', icon: Map },
    { name: 'Insights', href: '/insights', icon: PieChart },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);
    const [user, setUser] = useState({ name: 'User', email: 'User', role: 'Employee' });

    useEffect(() => {
        const storedName = localStorage.getItem('userName');
        const storedRole = localStorage.getItem('userRole');
        if (storedName) {
            setUser(prev => ({
                ...prev,
                name: storedName,
                role: storedRole || 'Employee'
            }));
        }
    }, []);

    // Hide sidebar on landing, login, and register pages
    const excludedPaths = ['/', '/login', '/register'];
    if (excludedPaths.includes(pathname)) return null;

    return (
        <div className={cn(
            "flex flex-col h-screen bg-[var(--surface)] border-r border-[var(--glass-border)] transition-all duration-300 backdrop-blur-xl z-50",
            collapsed ? "w-20" : "w-64"
        )}>
            {/* Logo Area */}
            <div className="flex items-center justify-center h-20 border-b border-[var(--glass-border)]">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="text-primary w-8 h-8 animate-pulse-slow" />
                    {!collapsed && (
                        <span className="font-bold text-xl tracking-tight text-[var(--text-main)]">
                            SmartDesk
                        </span>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 px-3 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--text-main)]/5",
                                isActive && "bg-primary/10 text-primary shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:bg-primary/10 hover:text-primary"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5", isActive && "animate-glow")} />
                            {!collapsed && <span className="font-medium">{item.name}</span>}

                            {/* Active Indicator Line */}
                            {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full shadow-[0_0_10px_#3b82f6]" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* User Profile Snippet (Bottom) */}
            <div className="p-4 border-t border-[var(--glass-border)]">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--text-main)]/5 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-xs font-bold ring-2 ring-[var(--surface)] text-white">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                    {!collapsed && (
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-[var(--text-main)]">{user.name}</span>
                            <span className="text-xs text-[var(--text-muted)]">
                                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
