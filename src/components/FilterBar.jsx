import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter, setSearchQuery, selectFilter, selectSearchQuery, selectAllTasks } from '../features/tasks/taskSlice';
import { Search } from 'lucide-react';
import clsx from 'clsx';

const FilterBar = () => {
    const dispatch = useDispatch();
    const currentFilter = useSelector(selectFilter);
    const searchQuery = useSelector(selectSearchQuery);
    const allTasks = useSelector(selectAllTasks);

    const counts = {
        all: allTasks.length,
        pending: allTasks.filter(t => t.status === 'pending').length,
        completed: allTasks.filter(t => t.status === 'completed').length
    };

    const filters = [
        { id: 'all', label: 'All Tasks' },
        { id: 'pending', label: 'Pending' },
        { id: 'completed', label: 'Completed' },
    ];

    return (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-4 z-30">

            {/* Segmented Control */}
            <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md p-1 rounded-xl flex w-full sm:w-auto shadow-sm border border-white/50 dark:border-zinc-800">
                {filters.map((filter) => (
                    <button
                        key={filter.id}
                        onClick={() => dispatch(setFilter(filter.id))}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300",
                            currentFilter === filter.id
                                ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20 scale-[1.02] ring-1 ring-white/20"
                                : "text-slate-500 dark:text-zinc-500 hover:text-slate-700 dark:hover:text-zinc-300 hover:bg-white/50 dark:hover:bg-zinc-800/50 hover:shadow-sm"
                        )}
                    >
                        <span>{filter.label}</span>
                        <span className={clsx(
                            "text-xs py-0.5 px-2 rounded-full transition-colors",
                            currentFilter === filter.id
                                ? "bg-white/20 text-white"
                                : "bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500"
                        )}>
                            {counts[filter.id]}
                        </span>
                    </button>
                ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72 group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-slate-400 dark:text-zinc-500 group-focus-within:text-violet-500 transition-colors" />
                </div>
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                    className="block w-full pl-10 pr-4 py-2.5 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-white/60 dark:border-zinc-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/50 transition-all shadow-sm"
                />
            </div>
        </div>
    );
};

export default FilterBar;
