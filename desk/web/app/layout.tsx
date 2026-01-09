import './globals.css';
import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import Sidebar from '@/components/layout/Sidebar';
import { ThemeProvider } from '@/components/ThemeProvider'; // Import

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
    title: 'Smart Helpdesk | AI Ops Platform',
    description: 'Next-Gen Autonomous IT Support',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} font-sans bg-background text-[var(--text-main)] antialiased overflow-hidden`} suppressHydrationWarning>
                <ThemeProvider storageKey="theme" defaultTheme="dark">
                    <div className="flex h-screen w-full">
                        <Sidebar />
                        <main className="flex-1 overflow-y-auto relative scrollbar-hide">
                            <div className="p-8 max-w-7xl mx-auto min-h-screen">
                                {children}
                            </div>
                        </main>
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
