/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class', // Enable manual toggling via class
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                surface: "var(--surface)",
                primary: "var(--primary)",
                secondary: "#1e293b", // Keep or map to var if needed
                accent: "#3b82f6",
                "glass-black": "var(--glass-bg)",
                "glass-border": "var(--glass-border)",
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px rgba(var(--primary), 0.2)' },
                    '100%': { boxShadow: '0 0 20px rgba(var(--primary), 0.6)' },
                }
            }
        },
    },
    plugins: [],
}
