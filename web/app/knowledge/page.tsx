'use client';

import { useState } from 'react';
import { Search, Book, FileText, ChevronRight, ThumbsUp, X, Clock, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function KnowledgeBase() {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeArticle, setActiveArticle] = useState<any>(null);

    const articles = [
        {
            id: 1,
            title: 'How to reset VPN credentials',
            category: 'Network',
            views: 1240,
            likes: 98,
            updated: '2 days ago',
            content: `
### Steps to Reset Credentials
1. Navigate to **identity.company.com** in your browser.
2. Click on "Forgot Password" or "Reset MFA".
3. Enter your employee ID and follow the SMS verification steps.
4. Once verified, you will receive a temporary PIN.
5. Open your GlobalProtect Client and use the PIN as your password.

**Note:** If you are locked out, please contact the Service Desk immediately.`
        },
        {
            id: 2,
            title: 'Setting up Outlook on mobile',
            category: 'Software',
            views: 850,
            likes: 245,
            updated: '1 week ago',
            content: `
### iOS & Android Setup
1. Download **Microsoft Outlook** from the App Store or Play Store.
2. Open the app and tap **Add Account**.
3. Enter your full company email address (e.g., *jane.doe@company.com*).
4. You will be redirected to the SSO login page.
5. Authenticate using your MFA app (Authenticator).
6. Enable notifications to ensure you don't miss urgent emails.`
        },
        {
            id: 3,
            title: 'Printer troubleshooting guide',
            category: 'Hardware',
            views: 620,
            likes: 45,
            updated: '3 weeks ago',
            content: `
### Common Issues
* **Paper Jam:** Check tray 2 and the rear access door.
* **Offline:** Ensure the ethernet cable is securely connected.
* **Low Toner:** Replace the cartridge if the display indicates < 10%.

### Adding a Printer
1. Go to **Settings > Devices > Printers & Scanners**.
2. Click **Add a printer or scanner**.
3. Select "Search directory" and type the printer ID sticker (e.g., *PR-FLOOR4*).`
        },
        {
            id: 4,
            title: 'Requesting new software license',
            category: 'Admin',
            views: 310,
            likes: 12,
            updated: '1 month ago',
            content: `
### License Request Process
72: All paid software requests must be approved by your department head.
1. Log in to the **Service Portal**.
2. Select **Catalog > Software**.
3. Find the software (e.g., Adobe Creative Cloud, Visio).
4. Click **Request License**.
5. Attach email approval from your manager.
   
*Standard processing time is 24-48 hours.*`
        },
        {
            id: 5,
            title: 'Fixing "System Slow" alerts',
            category: 'Performance',
            views: 980,
            likes: 156,
            updated: '5 days ago',
            content: `
### Quick Fixes
1. **Restart your machine:** This clears temporary cache and zombie processes.
2. **Check updates:** Go to Windows Updates and install pending patches.
3. **Close background apps:** Chrome tabs and heavy Excel sheets consume RAM.

If the issue persists, open a ticket with your **Hostname** attached.`
        },
        {
            id: 6,
            title: 'Guest Wi-Fi access policy',
            category: 'Network',
            views: 430,
            likes: 89,
            updated: '2 months ago',
            content: `
### Guest Policy
* **Network Name:** Company-Guest
* **Password:** *Welcome2024!* (Rotates quarterly)
* **Encryption:** WPA2-Personal

**Restrictions:** Guest network is isolated from internal servers and printers. Speed is capped at 10Mbps.`
        },
    ];

    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 relative min-h-[calc(100vh-6rem)]">
            <div className="text-center py-8">
                <h1 className="text-4xl font-bold text-[var(--text-main)] mb-4">Knowledge Base</h1>
                <p className="text-[var(--text-muted)] max-w-xl mx-auto mb-8">
                    Find answers instantly. Browse our curated guides and troubleshooting steps.
                </p>
                <div className="max-w-2xl mx-auto relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
                    <div className="relative flex items-center bg-[var(--surface)] rounded-xl border border-[var(--glass-border)] overflow-hidden">
                        <Search className="ml-4 text-[var(--text-muted)] w-5 h-5" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search for articles, errors, or guides..."
                            className="w-full bg-transparent border-none px-4 py-4 text-[var(--text-main)] focus:outline-none focus:ring-0 placeholder-[var(--text-muted)]"
                        />
                        <button className="bg-primary/20 text-primary px-6 py-2 m-2 rounded-lg font-medium hover:bg-primary hover:text-black transition-colors">
                            Search
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article, i) => (
                    <motion.div
                        layoutId={`card-${article.id}`}
                        onClick={() => setActiveArticle(article)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={article.id}
                        className="glass-card p-6 rounded-2xl hover:bg-[var(--text-main)]/5 transition-all cursor-pointer group border border-[var(--glass-border)] hover:border-primary/30 bg-[var(--surface)]"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                <FileText size={24} />
                            </div>
                            <span className="px-2 py-1 rounded text-xs font-medium bg-[var(--background)] text-[var(--text-muted)] border border-[var(--glass-border)]">
                                {article.category}
                            </span>
                        </div>
                        <h3 className="text-lg font-bold text-[var(--text-main)] mb-2 group-hover:text-primary transition-colors">{article.title}</h3>
                        <div className="flex items-center gap-4 text-xs text-[var(--text-muted)] mt-4">
                            <span className="flex items-center gap-1"><Book size={12} /> {article.views} Reads</span>
                            <span className="flex items-center gap-1"><ThumbsUp size={12} /> {article.likes}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {activeArticle && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setActiveArticle(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            layoutId={`card-${activeArticle.id}`}
                            className="relative w-full max-w-2xl bg-[var(--surface)] border border-[var(--glass-border)] rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[80vh]"
                        >
                            <div className="p-6 border-b border-[var(--glass-border)] flex justify-between items-start bg-[var(--background)]/50">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="px-2 py-1 rounded text-xs font-medium bg-primary/20 text-primary border border-primary/20">
                                            {activeArticle.category}
                                        </span>
                                        <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                                            <Clock size={12} /> Updated {activeArticle.updated}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-[var(--text-main)]">{activeArticle.title}</h2>
                                </div>
                                <button
                                    onClick={() => setActiveArticle(null)}
                                    className="p-2 rounded-full hover:bg-[var(--text-main)]/10 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-8 overflow-y-auto text-[var(--text-main)] leading-relaxed space-y-4">
                                <div className="prose prose-invert prose-sm max-w-none text-[var(--text-main)]">
                                    {activeArticle.content.split('\n').map((line: string, i: number) => (
                                        <p key={i} className="mb-2">
                                            {line.startsWith('###') ? (
                                                <span className="text-lg font-bold text-[var(--text-main)] block mt-4 mb-2">{line.replace('###', '')}</span>
                                            ) : line.startsWith('*') || line.startsWith('-') ? (
                                                <span className="block pl-4 border-l-2 border-[var(--glass-border)] ml-1">{line.replace(/^[\*-]\s/, '')}</span>
                                            ) : (
                                                <span className="text-[var(--text-muted)]/90">{line}</span>
                                            )}
                                        </p>
                                    ))}
                                </div>
                            </div>

                            <div className="p-4 border-t border-[var(--glass-border)] bg-[var(--background)]/50 flex justify-between items-center">
                                <div className="flex gap-4">
                                    <button className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-green-500 transition-colors">
                                        <ThumbsUp size={16} /> Helpful ({activeArticle.likes})
                                    </button>
                                    <button className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                                        <Share2 size={16} /> Share
                                    </button>
                                </div>
                                <button
                                    onClick={() => setActiveArticle(null)}
                                    className="px-4 py-2 bg-[var(--glass-border)] hover:bg-[var(--glass-border)]/80 text-[var(--text-main)] rounded-lg text-sm font-medium transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
