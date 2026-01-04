import React, { useMemo, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectAllTasks } from '../features/tasks/taskSlice';
import { Trophy } from 'lucide-react';
import clsx from 'clsx';
import confetti from 'canvas-confetti';

const ProgressDashboard = () => {
    const tasks = useSelector(selectAllTasks);

    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.status === 'completed').length;
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
        return { total, completed, percentage };
    }, [tasks]);

    useEffect(() => {
        if (stats.percentage === 100 && stats.total > 0) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#8b5cf6', '#a855f7', '#3b82f6', '#10b981'] // Custom premium colors
            });
        }
    }, [stats.percentage, stats.total]);

    if (stats.total === 0) return null;

    const getMessage = () => {
        if (stats.percentage === 0) return "Let's get started!";
        if (stats.percentage < 50) return "Great start, keep going!";
        if (stats.percentage < 80) return "You're on a roll!";
        if (stats.percentage === 100) return "All tasks completed! 🎉";
        return "Almost there!";
    };

    return (
        <div className="mb-8">
            <div className="bg-white/80 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-1">
                            Your Progress
                        </h2>
                        <p className="text-slate-500 dark:text-zinc-400 text-sm font-medium">
                            {getMessage()}
                        </p>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-zinc-800 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-zinc-700">
                        <Trophy size={16} className={clsx("transition-colors", stats.percentage === 100 ? "text-yellow-500" : "text-slate-400 dark:text-zinc-500")} />
                        <span className="text-sm font-bold text-slate-700 dark:text-zinc-200">
                            {stats.completed}/{stats.total}
                        </span>
                    </div>
                </div>

                {/* Progress Bar Container */}
                <div className="h-3 w-full bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden relative">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-30 w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#00000005_10px,#00000005_20px)] dark:bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#ffffff05_10px,#ffffff05_20px)]" />

                    {/* Active Bar */}
                    <div
                        className="h-full bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out relative"
                        style={{ width: `${stats.percentage}%` }}
                    >
                        {/* Shimmer Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full -translate-x-full animate-[shimmer_2s_infinite]" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProgressDashboard;
