"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('admin');
    const [error, setError] = useState('');
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const roleParam = searchParams.get('role');
        const emailParam = searchParams.get('email');

        if (roleParam) setRole(roleParam);
        if (emailParam) {
            setEmail(emailParam);
            // Auto-fill demo passwords
            if (emailParam === 'admin@smarthelpdesk.com') setPassword('admin123');
            if (emailParam === 'agent@smarthelpdesk.com') setPassword('agent123');
            if (emailParam === 'employee@smarthelpdesk.com') setPassword('employee123');
        }
    }, [searchParams]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('http://localhost:3001/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (res.ok) {
                const data = await res.json();
                localStorage.setItem('token', data.access_token);
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', data.name || email.split('@')[0]);
                localStorage.setItem('userRole', role);

                // Role-based Redirect
                if (role === 'admin') router.push('/admin');
                else if (role === 'technician') router.push('/technician/mobile');
                else router.push('/chat');
            } else {
                const err = await res.json();
                setError(err.error || 'Login failed');
            }
        } catch (err) {
            setError('Connection refused');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)] selection:bg-primary selection:text-black overflow-hidden relative transition-colors duration-300">
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-primary/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-blue-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,var(--background),rgba(255,255,255,0))]" />
            </div>

            <div className="w-full max-w-md mx-4 relative z-10">
                <div className="bg-[var(--surface)] border border-[var(--glass-border)] rounded-2xl p-8 backdrop-blur-xl shadow-2xl shadow-black/20">
                    <div className="text-center mb-8">
                        <Link href="/" className="inline-block mb-4">
                            <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[var(--text-main)] to-gray-400">
                                SmartDesk
                            </h1>
                        </Link>
                        <h2 className="text-xl font-semibold text-[var(--text-main)]">Welcome back</h2>
                        <p className="text-sm text-[var(--text-muted)] mt-2">Enter your credentials to access the dashboard.</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Role</label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:bg-[var(--background)]/80 appearance-none"
                            >
                                <option value="admin">Admin</option>
                                <option value="technician">Technician</option>
                                <option value="employee">Employee</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:bg-[var(--background)]/80"
                                placeholder="name@company.com"
                                required
                            />
                        </div>
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Password</label>
                                <a href="#" className="text-xs text-primary hover:text-primary/80 transition-colors">Forgot password?</a>
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[var(--background)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:bg-[var(--background)]/80"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="mt-8 text-center pt-6 border-t border-[var(--glass-border)]">
                        <p className="text-sm text-[var(--text-muted)]">
                            Don't have an account?{' '}
                            <Link href="/register" className="text-primary hover:text-primary/80 font-medium transition-colors">
                                Create account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
