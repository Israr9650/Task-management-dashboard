import React from 'react';
import { Moon, Sun, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';


const Layout = ({ children }) => {
    const { isDark, toggleTheme } = useTheme();

    return (
        <div className="min-h-screen flex flex-col transition-colors duration-300">
            {/* Top Gradient Accent - Ethereal Glow */}
            <div className="h-1.5 bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500" />

            {/* Glassmorphism Header */}
            <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-zinc-900/80 border-b border-slate-200/60 dark:border-zinc-800/60 transition-colors duration-300">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-violet-600 to-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-violet-600/30">
                            <CheckCircle2 size={24} strokeWidth={2.5} />
                        </div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent tracking-tight">
                            TaskFlow
                        </h1>
                    </div>

                    <button
                        onClick={toggleTheme}
                        className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-zinc-800/50 text-slate-500 dark:text-zinc-400 hover:bg-white hover:text-violet-600 dark:hover:bg-zinc-700/80 dark:hover:text-white transition-all active:scale-95 shadow-sm hover:shadow-md ring-1 ring-slate-900/5 dark:ring-white/10"
                        aria-label="Toggle theme"
                    >
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 py-10 px-4 sm:px-6">
                <div className="max-w-3xl mx-auto w-full">
                    {children}
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/50 backdrop-blur-md py-8 text-center transition-colors">
                <p className="text-sm font-medium text-slate-500 dark:text-zinc-500">
                    Frontend Internship Assignment
                </p>
                <p className="text-xs text-slate-400 dark:text-zinc-600 mt-1">
                    Designed with Ethereal Flow
                </p>
            </footer>
        </div>
    );
};

export default Layout;
