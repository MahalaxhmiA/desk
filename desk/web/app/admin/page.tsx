"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface User {
    id: number;
    email: string;
    role: string;
    createdAt: string;
}

export default function AdminDashboard() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            const token = localStorage.getItem('token');
            if (!token) return;

            try {
                const res = await fetch('http://localhost:3001/users', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (res.ok) {
                    const data = await res.json();
                    setUsers(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-[var(--text-main)]">Admin Console</h1>
                        <p className="text-[var(--text-muted)]">System Configuration & User Management</p>
                    </div>
                    <Link href="/dashboard" className="text-primary hover:text-primary/80 font-medium transition-colors">
                        Go to Agent Dashboard
                    </Link>
                </div>

                <div className="bg-[var(--surface)] rounded-xl shadow-lg border border-[var(--glass-border)] overflow-hidden">
                    <div className="p-6 border-b border-[var(--glass-border)]">
                        <h2 className="text-lg font-bold text-[var(--text-main)]">User Directory</h2>
                    </div>

                    {loading ? (
                        <div className="p-8 text-center text-[var(--text-muted)]">Loading users...</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-[var(--glass-border)]">
                                <thead className="bg-[var(--background)]/50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Role</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Joined</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-transparent divide-y divide-[var(--glass-border)]">
                                    {users.map((user) => (
                                        <tr key={user.id} className="hover:bg-[var(--text-main)]/5 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-muted)]">#{user.id}</td>
                                            <td className="px-6 py-4 text-sm text-[var(--text-main)] font-medium">{user.email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2.5 py-0.5 inline-flex text-xs font-semibold rounded-full 
                                                    ${user.role === 'admin' ? 'bg-purple-500/10 text-purple-500 border border-purple-500/20' :
                                                        user.role === 'agent' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : 'bg-[var(--text-muted)]/10 text-[var(--text-muted)] border border-[var(--glass-border)]'}`}>
                                                    {user.role.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-[var(--text-muted)]">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
