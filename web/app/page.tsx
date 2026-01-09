'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bot, ShieldCheck, Zap, Globe, ArrowRight, CheckCircle2, Wrench, Users } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--text-main)] selection:bg-primary selection:text-black overflow-x-hidden transition-colors duration-300">
            {/* Background Ambience */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-primary/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,var(--background),rgba(255,255,255,0))]" />
            </div>

            {/* Navbar */}
            <header className="fixed top-0 w-full z-50 border-b border-[var(--glass-border)] bg-[var(--surface)]/80 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                            <ShieldCheck className="text-white w-6 h-6" />
                        </div>
                        <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[var(--text-main)] to-gray-400">
                            SmartDesk
                        </span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link href="/login" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                            Log In
                        </Link>
                        <Link
                            href="/register"
                            className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative z-10 pt-40 pb-20 lg:pt-52 lg:pb-32 px-6">
                <div className="container mx-auto text-center max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--glass-border)] text-xs font-medium text-primary mb-8"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                        </span>
                        v2.0 Now Available
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 text-[var(--text-main)]"
                    >
                        The Future of <br className="hidden lg:block" />
                        <span className="text-primary">Intelligent Support</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg lg:text-xl text-[var(--text-muted)] mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        Resolve issues faster with our AI-powered helpdesk. Seamlessly manage tickets, automate workflows, and empower your team with predictive insights that actually work.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link
                            href="/register"
                            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-105 flex items-center justify-center gap-2"
                        >
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/auth/roles"
                            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[var(--surface)] text-[var(--text-main)] font-bold text-lg border border-[var(--glass-border)] hover:bg-[var(--surface)]/80 transition-all flex items-center justify-center"
                        >
                            View Demo
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="relative z-10 py-24 bg-[var(--surface)]/30 backdrop-blur-sm">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Bot,
                                title: "AI-Powered Automation",
                                desc: "Auto-resolve up to 40% of L1 tickets with our advanced conversational AI models."
                            },
                            {
                                icon: Zap,
                                title: "Real-time Insights",
                                desc: "Track performance metrics, SLA breaches, and team efficiency in real-time."
                            },
                            {
                                icon: Globe,
                                title: "Global Scale",
                                desc: "Deploy anywhere with our edge-optimized infrastructure. Multi-language support included."
                            }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-2xl bg-[var(--surface)] border border-[var(--glass-border)] hover:border-primary/50 transition-colors group"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-[var(--glass-border)] to-[var(--surface)] border border-[var(--glass-border)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <feature.icon className="w-7 h-7 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-[var(--text-main)]">{feature.title}</h3>
                                <p className="text-[var(--text-muted)] leading-relaxed">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Proof Section */}
            <section className="relative z-10 py-24 border-t border-[var(--glass-border)]">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 space-y-8">
                            <h2 className="text-4xl font-bold text-[var(--text-main)]">Trusted by modern engineering teams</h2>
                            <div className="space-y-4">
                                {[
                                    "99.9% Uptime SLA Guarantee",
                                    "Enterprise-grade Security (SOC2 Type II)",
                                    "Seamless JIRA & Slack Integration",
                                    "24/7 Dedicated Support"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="text-primary w-6 h-6" />
                                        <span className="text-[var(--text-muted)] text-lg">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex-1 w-full">
                            <div className="relative aspect-video rounded-2xl overflow-hidden border border-[var(--glass-border)] shadow-2xl shadow-primary/10 bg-[var(--surface)]">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent mix-blend-overlay" />
                                {/* Abstract Dashboard UI Mockup */}
                                <div className="p-8 flex flex-col gap-4">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-20 h-6 bg-[var(--background)] rounded-md" />
                                        <div className="flex-1" />
                                        <div className="w-8 h-8 rounded-full bg-[var(--background)]" />
                                    </div>
                                    <div className="flex gap-6">
                                        <div className="w-1/4 h-32 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]" />
                                        <div className="w-1/4 h-32 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]" />
                                        <div className="w-1/4 h-32 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]" />
                                        <div className="w-1/4 h-32 bg-[var(--background)] rounded-xl border border-[var(--glass-border)]" />
                                    </div>
                                    <div className="flex-1 h-40 bg-[var(--background)] rounded-xl border border-[var(--glass-border)] mt-4 group">
                                        <div className="h-full flex items-center justify-center text-[var(--text-muted)] font-mono text-xs group-hover:text-primary transition-colors">
                                            Interactive Dashboard Preview
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-[var(--glass-border)] bg-[var(--surface)]">
                <div className="container mx-auto px-6 text-center text-[var(--text-muted)]">
                    <p>&copy; 2026 SmartDesk Platform. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
