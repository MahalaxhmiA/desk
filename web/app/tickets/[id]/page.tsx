"use client";

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';

interface Ticket {
    id: number;
    title: string;
    description: string;
    status: string;
    priority: string;
    category: string;
    slaBreachAt: string;
    user: {
        email: string;
    };
    createdAt: string;
    comments?: {
        id: number;
        content: string;
        user: { email: string };
        createdAt: string;
    }[];
}

export default function TicketDetail() {
    const params = useParams();
    const id = params?.id;
    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [loading, setLoading] = useState(true);
    const [timeLeft, setTimeLeft] = useState<string>('');
    const [newComment, setNewComment] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!id) return;

        const fetchTicket = async () => {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:3001/tickets/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const data = await res.json();
                setTicket(data);
            } else {
                setTicket(null);
            }
            setLoading(false);
        };

        fetchTicket();
    }, [id]);

    useEffect(() => {
        if (!ticket || !ticket.slaBreachAt) return;

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const breachTime = new Date(ticket.slaBreachAt).getTime();
            const distance = breachTime - now;

            if (distance < 0) {
                setTimeLeft('BREACHED');
                clearInterval(timer);
            } else {
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                setTimeLeft(`${hours}h ${minutes}m`);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [ticket]);

    const handleAddComment = async () => {
        if (!ticket || !newComment.trim()) return;
        setSubmitting(true);

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:3001/tickets/${ticket.id}/comments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ content: newComment }),
            });

            if (res.ok) {
                const comment = await res.json();
                // Optimistically update or refetch
                // Let's refetch for simplicity regarding sorting/populating
                const refetch = await fetch(`http://localhost:3001/tickets/${ticket.id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const updatedTicket = await refetch.json();
                setTicket(updatedTicket);
                setNewComment('');
            }
        } catch (error) {
            console.error('Failed to post comment');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="p-8">Loading...</div>;
    if (!ticket) return <div className="p-8">Ticket not found</div>;

    return (
        <div className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <Link href="/dashboard" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        ← Back to Dashboard
                    </Link>
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                    {/* Header */}
                    <div className="bg-slate-50 p-6 border-b border-slate-200 flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-slate-500 font-mono text-sm">#{ticket.id}</span>
                                <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full 
                                    ${ticket.priority === 'critical' ? 'bg-red-100 text-red-800' :
                                        ticket.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                                            ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                    {ticket.priority.toUpperCase()}
                                </span>
                            </div>
                            <h1 className="text-2xl font-bold text-slate-900">{ticket.title}</h1>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-slate-500 uppercase font-semibold mb-1">SLA Time Remaining</div>
                            <div className={`text-xl font-bold font-mono 
                                ${timeLeft === 'BREACHED' ? 'text-red-600' : 'text-blue-600'}`}>
                                {timeLeft || '--'}
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-6">
                        <div className="prose max-w-none text-slate-700">
                            <h3 className="text-sm font-semibold text-slate-900 mb-2">Description</h3>
                            <p className="whitespace-pre-wrap">{ticket.description}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
                            <div>
                                <h4 className="text-xs font-semibold text-slate-500 uppercase">Category</h4>
                                <p className="text-slate-900 font-medium">{ticket.category || 'Uncategorized'}</p>
                            </div>
                            <div>
                                <h4 className="text-xs font-semibold text-slate-500 uppercase">Status</h4>
                                <p className="text-slate-900 font-medium capitalize">{ticket.status}</p>
                            </div>
                            <div>
                                <h4 className="text-xs font-semibold text-slate-500 uppercase">Reporter</h4>
                                <p className="text-slate-900">{ticket.user.email}</p>
                            </div>
                            <div>
                                <h4 className="text-xs font-semibold text-slate-500 uppercase">Created</h4>
                                <p className="text-slate-900">{new Date(ticket.createdAt).toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Comments Section */}
                <div className="mt-8">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Activity Log</h3>

                    <div className="space-y-6 mb-8">
                        {ticket.comments?.map((comment) => (
                            <div key={comment.id} className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0 text-xs font-bold text-slate-600">
                                    {comment.user.email.substring(0, 2).toUpperCase()}
                                </div>
                                <div className="flex-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-sm font-semibold text-slate-900">{comment.user.email}</span>
                                        <span className="text-xs text-slate-500">
                                            {new Date(comment.createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                    <p className="text-slate-700 text-sm whitespace-pre-wrap">{comment.content}</p>
                                </div>
                            </div>
                        ))}
                        {(!ticket.comments || ticket.comments.length === 0) && (
                            <p className="text-slate-500 text-sm italic">No comments yet.</p>
                        )}
                    </div>

                    {/* Add Comment Box */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Type your reply here..."
                            className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                        />
                        <div className="flex justify-end mt-2">
                            <button
                                onClick={handleAddComment}
                                disabled={submitting || !newComment.trim()}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium disabled:opacity-50 transition-colors"
                            >
                                {submitting ? 'Posting...' : 'Post Reply'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
