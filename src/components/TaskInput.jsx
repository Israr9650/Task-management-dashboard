import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../features/tasks/taskSlice';
import { Plus, Sparkles } from 'lucide-react';
import clsx from 'clsx';

const TaskInput = () => {
    const [title, setTitle] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        try {
            await dispatch(addTask({ title: title.trim() })).unwrap();
            setTitle('');
        } catch (err) {
            console.error('Failed to add task:', err);
        }
    };

    return (
        <div className={clsx(
            "bg-white dark:bg-zinc-900 rounded-2xl p-6 transition-all duration-300",
            "border border-slate-200 dark:border-zinc-800",
            "shadow-lg shadow-slate-200/50 dark:shadow-none",
            isFocused && "ring-2 ring-violet-500/20 border-violet-500/50 dark:border-violet-500/40"
        )}>
            <div className="flex items-center gap-3 mb-5">
                <div className="bg-violet-100 dark:bg-violet-900/30 p-2 rounded-xl text-violet-600 dark:text-violet-400">
                    <Sparkles size={18} />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">Add New Task</h2>
                    <p className="text-sm text-slate-500 dark:text-zinc-400">What's on your mind?</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="What needs to be done today?"
                    className="flex-1 px-4 py-3 bg-slate-50/50 dark:bg-zinc-800/50 border border-slate-200 dark:border-zinc-700/80 rounded-xl text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-transparent transition-all shadow-sm"
                />
                <button
                    type="submit"
                    disabled={!title.trim()}
                    className="inline-flex justify-center items-center px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-violet-600/30 hover:shadow-violet-600/50 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-y-0"
                >
                    <Plus className="w-5 h-5 mr-1.5" strokeWidth={2.5} />
                    <span>Create</span>
                </button>
            </form>
        </div>
    );
};

export default TaskInput;
