'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Shield, Wrench, ArrowRight } from 'lucide-react';

export default function RolesPage() {
    const roles = [
        {
            id: 'employee',
            title: 'Employee',
            icon: User,
            description: 'Access self-service support, chat with AI, and track your tickets.',
            color: 'from-blue-500 to-cyan-500',
            link: '/login?role=employee&email=employee@smarthelpdesk.com'
        },
        {
            id: 'technician',
            title: 'Technician',
            icon: Wrench,
            description: 'Manage assigned tickets, view route maps, and use AI diagnostics.',
            color: 'from-orange-500 to-amber-500',
            link: '/login?role=technician&email=agent@smarthelpdesk.com'
        },
        {
            id: 'admin',
            title: 'Administrator',
            icon: Shield,
            description: 'Monitor global operations, SLAs, automation rules, and analytics.',
            color: 'from-purple-500 to-pink-500',
            link: '/login?role=admin&email=admin@smarthelpdesk.com'
        }
    ];

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)] px-6 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-primary/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-blue-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,var(--background),rgba(255,255,255,0))]" />
            </div>

            <div className="relative z-10 max-w-5xl w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-[var(--text-main)]">
                        Select Your Role
                    </h1>
                    <p className="text-xl text-[var(--text-muted)]">
                        Choose a persona to explore the Smart Helpdesk platform.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {roles.map((role, i) => (
                        <Link href={role.link} key={role.id} className="group">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="h-full p-8 rounded-3xl bg-[var(--surface)] border border-[var(--glass-border)] hover:border-primary/50 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 relative overflow-hidden"
                            >
                                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-br ${role.color}`} />

                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-6 shadow-lg`}>
                                    <role.icon className="w-8 h-8 text-white" />
                                </div>

                                <h3 className="text-2xl font-bold mb-3 text-[var(--text-main)] group-hover:text-primary transition-colors">
                                    {role.title}
                                </h3>
                                <p className="text-[var(--text-muted)] leading-relaxed mb-8">
                                    {role.description}
                                </p>

                                <div className="flex items-center text-sm font-bold text-primary">
                                    Continue as {role.title}
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link href="/" className="text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors text-sm">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
