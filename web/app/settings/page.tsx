'use client';

import { useState, useEffect } from 'react';
import { User, Bell, Shield, Lock, Smartphone, Globe, Moon, LogOut, Check, Sun, Github, Slack, Database } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
    const router = useRouter();
    const [theme, setTheme] = useState('dark');
    const [activeTab, setActiveTab] = useState('Profile');
    const [profile, setProfile] = useState({
        firstName: '',
        lastName: '',
        email: 'Loading...'
    });

    const [notifications, setNotifications] = useState({
        email: true,
        push: false,
        slack: true
    });

    useEffect(() => {
        const storedName = localStorage.getItem('userName');
        const storedEmail = localStorage.getItem('userEmail');
        const storedTheme = localStorage.getItem('theme');

        if (storedTheme) setTheme(storedTheme);

        let first = 'User';
        let last = '';

        if (storedName) {
            const parts = storedName.split(' ');
            first = parts[0];
            last = parts.slice(1).join(' ');
        }

        setProfile({
            firstName: first,
            lastName: last,
            email: storedEmail || ''
        });
    }, []);

    // Effect to apply theme change immediately
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');

        if (theme === 'system') {
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            root.classList.add(systemTheme);
        } else {
            root.classList.add(theme);
        }
        localStorage.setItem('theme', theme);
        window.dispatchEvent(new Event('storage'));
    }, [theme]);

    const handleSignOut = () => {
        localStorage.clear();
        router.push('/');
    };

    // Content Renderers
    const renderProfile = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Profile Card */}
            <div className="glass-card rounded-2xl p-6 border border-[var(--glass-border)] bg-[var(--surface)]/50">
                <h2 className="text-lg font-bold text-[var(--text-main)] mb-6">Profile Details</h2>
                <div className="flex items-start gap-6">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary text-2xl font-bold border border-primary/50">
                        {profile.firstName.charAt(0)}{profile.lastName ? profile.lastName.charAt(0) : ''}
                    </div>
                    <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs text-[var(--text-muted)] uppercase font-bold">First Name</label>
                                <input
                                    type="text"
                                    value={profile.firstName}
                                    onChange={(e) => setProfile(p => ({ ...p, firstName: e.target.value }))}
                                    className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm text-[var(--text-main)] focus:border-primary/50 focus:outline-none placeholder-[var(--text-muted)]"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-[var(--text-muted)] uppercase font-bold">Last Name</label>
                                <input
                                    type="text"
                                    value={profile.lastName}
                                    onChange={(e) => setProfile(p => ({ ...p, lastName: e.target.value }))}
                                    className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm text-[var(--text-main)] focus:border-primary/50 focus:outline-none placeholder-[var(--text-muted)]"
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-[var(--text-muted)] uppercase font-bold">Email Address</label>
                            <input
                                type="email"
                                value={profile.email}
                                className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm text-[var(--text-muted)] focus:border-primary/50 focus:outline-none"
                                disabled
                            />
                        </div>
                    </div>
                </div>
                <div className="mt-6 flex justify-end">
                    <button className="bg-primary text-primary-foreground font-bold px-4 py-2 rounded-lg text-sm hover:bg-primary/90 transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>

            {/* Appearance */}
            <div className="glass-card rounded-2xl p-6 border border-[var(--glass-border)] bg-[var(--surface)]/50">
                <h2 className="text-lg font-bold text-[var(--text-main)] mb-6">Appearance</h2>
                <div className="grid grid-cols-3 gap-4">
                    {[
                        { id: 'dark', label: 'Dark', icon: Moon },
                        { id: 'light', label: 'Light', icon: Sun },
                        { id: 'system', label: 'System', icon: Smartphone },
                    ].map((themeOption) => (
                        <div
                            key={themeOption.id}
                            onClick={() => setTheme(themeOption.id)}
                            className={`p-4 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-all ${theme === themeOption.id
                                ? 'border-primary bg-primary/20 opacity-100'
                                : 'border-[var(--glass-border)] bg-[var(--background)] opacity-50 hover:opacity-80'
                                }`}
                        >
                            <themeOption.icon className={theme === themeOption.id ? 'text-primary' : 'text-[var(--text-muted)]'} />
                            <span className={`text-sm font-medium ${theme === themeOption.id ? 'text-[var(--text-main)]' : 'text-[var(--text-muted)]'}`}>
                                {themeOption.label}
                            </span>
                            {theme === themeOption.id && (
                                <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center mt-2">
                                    <Check size={10} className="text-primary-foreground" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderNotifications = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="glass-card rounded-2xl p-6 border border-[var(--glass-border)] bg-[var(--surface)]/50">
                <h2 className="text-lg font-bold text-[var(--text-main)] mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                    {[
                        { id: 'email', label: 'Email Alerts', sub: 'Receive daily digests and critical alerts' },
                        { id: 'push', label: 'Push Notifications', sub: 'Receive real-time mobile updates' },
                        { id: 'slack', label: 'Slack Integration', sub: 'Sync tickets to #helpdesk-alerts' },
                    ].map((setting) => (
                        <div key={setting.id} className="flex items-center justify-between p-3 rounded-xl bg-[var(--background)] border border-[var(--glass-border)]">
                            <div>
                                <div className="text-sm font-medium text-[var(--text-main)]">{setting.label}</div>
                                <div className="text-xs text-[var(--text-muted)]">{setting.sub}</div>
                            </div>
                            <button
                                onClick={() => setNotifications(prev => ({ ...prev, [setting.id]: !prev[setting.id as keyof typeof notifications] }))}
                                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${notifications[setting.id as keyof typeof notifications] ? 'bg-primary' : 'bg-zinc-600'}`}
                            >
                                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${notifications[setting.id as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-0'}`} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderSecurity = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="glass-card rounded-2xl p-6 border border-[var(--glass-border)] bg-[var(--surface)]/50">
                <h2 className="text-lg font-bold text-[var(--text-main)] mb-6">Security Settings</h2>

                <div className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs text-[var(--text-muted)] uppercase font-bold">Current Password</label>
                        <input type="password" placeholder="••••••••" className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm text-[var(--text-main)] focus:border-primary/50 focus:outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs text-[var(--text-muted)] uppercase font-bold">New Password</label>
                            <input type="password" placeholder="••••••••" className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm text-[var(--text-main)] focus:border-primary/50 focus:outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-[var(--text-muted)] uppercase font-bold">Confirm New Password</label>
                            <input type="password" placeholder="••••••••" className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm text-[var(--text-main)] focus:border-primary/50 focus:outline-none" />
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button className="bg-primary text-primary-foreground font-bold px-4 py-2 rounded-lg text-sm hover:bg-primary/90 transition-colors flex items-center gap-2">
                            <Shield size={16} /> Update Security
                        </button>
                    </div>
                </div>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-[var(--glass-border)] bg-[var(--surface)]/50">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-[var(--text-main)]">Two-Factor Authentication</h3>
                        <p className="text-xs text-[var(--text-muted)]">Add an extra layer of security to your account</p>
                    </div>
                    <button className="border border-[var(--glass-border)] text-[var(--text-main)] px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[var(--surface)] transition-colors">
                        Enable 2FA
                    </button>
                </div>
            </div>
        </div>
    );

    const renderIntegrations = () => (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="glass-card rounded-2xl p-6 border border-[var(--glass-border)] bg-[var(--surface)]/50">
                <h2 className="text-lg font-bold text-[var(--text-main)] mb-6">Connected Apps</h2>
                <div className="space-y-4">
                    {[
                        { name: 'Slack', icon: Slack, desc: 'Receive ticket notifications in channels', connected: true },
                        { name: 'GitHub', icon: Github, desc: 'Link commits to tickets automatically', connected: false },
                        { name: 'Jira', icon: Database, desc: 'Sync issues bi-directionally', connected: false },
                    ].map((app) => (
                        <div key={app.name} className="flex items-center justify-between p-4 rounded-xl bg-[var(--background)] border border-[var(--glass-border)]">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[var(--surface)] flex items-center justify-center border border-[var(--glass-border)]">
                                    <app.icon size={20} className="text-[var(--text-main)]" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-[var(--text-main)]">{app.name}</div>
                                    <div className="text-xs text-[var(--text-muted)]">{app.desc}</div>
                                </div>
                            </div>
                            <button
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${app.connected
                                    ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                                    : 'bg-[var(--surface)] text-[var(--text-main)] border border-[var(--glass-border)] hover:bg-[var(--text-main)]/5'
                                    }`}
                            >
                                {app.connected ? 'Connected' : 'Connect'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-[var(--text-main)] tracking-tight flex items-center gap-3">
                    <User className="h-8 w-8 text-primary" />
                    Account Settings
                </h1>
                <p className="text-[var(--text-muted)] mt-2">Manage your profile, preferences, and integrations</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Navigation Sidebar */}
                <div className="space-y-2">
                    {[
                        { name: 'Profile', icon: User },
                        { name: 'Notifications', icon: Bell },
                        { name: 'Security', icon: Shield },
                        { name: 'Integrations', icon: Globe },
                    ].map((item) => (
                        <button
                            key={item.name}
                            onClick={() => setActiveTab(item.name)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === item.name ? 'bg-[var(--surface)] text-[var(--text-main)] border border-[var(--glass-border)] shadow-lg' : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface)]/50'
                                }`}
                        >
                            <item.icon size={18} />
                            {item.name}
                        </button>
                    ))}

                    <div className="pt-8 mt-8 border-t border-[var(--glass-border)]">
                        <button
                            onClick={handleSignOut}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors">
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </div>
                </div>

                {/* Main Content Area - Dynamic Render */}
                <div className="md:col-span-2">
                    {activeTab === 'Profile' && renderProfile()}
                    {activeTab === 'Notifications' && renderNotifications()}
                    {activeTab === 'Security' && renderSecurity()}
                    {activeTab === 'Integrations' && renderIntegrations()}
                </div>
            </div>
        </div>
    );
}
