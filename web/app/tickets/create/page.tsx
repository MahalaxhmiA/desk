'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send, Paperclip, FileText, CheckCircle } from 'lucide-react';

export default function CreateTicketPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('low');
    const [category, setCategory] = useState('general');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSuccess(true);
        }, 1500);
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-4">
                <div className="glass-card p-8 rounded-2xl max-w-md w-full text-center border border-green-500/20 bg-green-500/5">
                    <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-[var(--text-main)] mb-2">Ticket Created!</h2>
                    <p className="text-[var(--text-muted)] mb-8">
                        Your request has been logged successfully. Support Ticket #2891 has been assigned to the engineering team.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link href="/dashboard" className="px-6 py-3 rounded-xl bg-[var(--surface)] border border-[var(--glass-border)] text-[var(--text-main)] hover:bg-[var(--surface)]/80 transition-colors">
                            Dashboard
                        </Link>
                        <button onClick={() => setSuccess(false)} className="px-6 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                            Create Another
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--background)] p-6 flex flex-col items-center">
            <header className="w-full max-w-2xl flex items-center mb-8">
                <Link href="/dashboard" className="p-2 -ml-2 rounded-full hover:bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <h1 className="text-2xl font-bold text-[var(--text-main)] ml-4">Raise New Ticket</h1>
            </header>

            <form onSubmit={handleSubmit} className="w-full max-w-2xl glass-card p-8 rounded-3xl border border-[var(--glass-border)] bg-[var(--surface)]/50 space-y-6">

                <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider">Issue Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Cannot access VPN from home"
                        className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-primary/50"
                        >
                            <option value="general">General Inquiry</option>
                            <option value="hardware">Hardware Issue</option>
                            <option value="software">Software/Access</option>
                            <option value="network">Network/Connectivity</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider">Priority</label>
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-primary/50"
                        >
                            <option value="low">Low - Routine</option>
                            <option value="medium">Medium - Standard</option>
                            <option value="high">High - Urgent</option>
                            <option value="critical">Critical - Blocker</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider">Detailed Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe the issue in detail..."
                        rows={6}
                        className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider">Attachments</label>
                    <div className="border-2 border-dashed border-[var(--glass-border)] rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-[var(--surface)] transition-colors cursor-pointer group">
                        <div className="w-12 h-12 bg-[var(--surface)] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Paperclip className="h-6 w-6 text-[var(--text-muted)]" />
                        </div>
                        <p className="text-sm text-[var(--text-main)] font-medium">Click to upload or drag and drop</p>
                        <p className="text-xs text-[var(--text-muted)] mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                    </div>
                </div>

                <div className="pt-4 flex items-center gap-4">
                    <Link
                        href="/dashboard"
                        className="flex-1 py-4 rounded-xl text-center font-bold text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface)] transition-colors"
                    >
                        Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-[2] bg-primary text-primary-foreground py-4 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            <span className="animate-pulse">Submitting Ticket...</span>
                        ) : (
                            <>
                                <Send size={18} /> Submit Request
                            </>
                        )}
                    </button>
                </div>

            </form>
        </div>
    );
}
