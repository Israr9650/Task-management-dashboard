
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredTasks, selectTaskStatus, selectFilter, selectSearchQuery, fetchTasks } from '../features/tasks/taskSlice';
import TaskItem from './TaskItem';
import { Loader2, Inbox, Search } from 'lucide-react';

const TaskList = () => {
    const dispatch = useDispatch();
    const tasks = useSelector(selectFilteredTasks);
    const status = useSelector(selectTaskStatus);
    const filter = useSelector(selectFilter);
    const searchQuery = useSelector(selectSearchQuery);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchTasks());
        }
    }, [status, dispatch]);

    if (status === 'loading') {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400 dark:text-zinc-500 animate-pulse">
                <Loader2 className="w-10 h-10 animate-spin mb-3" />
                <p>Loading tasks...</p>
            </div>
        );
    }

    if (status === 'failed') {
        return (
            <div className="text-center py-10 text-rose-500 bg-rose-50 dark:bg-rose-900/20 rounded-xl border border-rose-100 dark:border-rose-900">
                <p>Failed to load tasks. Please try again.</p>
            </div>
        );
    }

    if (tasks.length === 0) {
        if (searchQuery) {
            return (
                <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-slate-400 dark:text-zinc-500" />
                    </div>
                    <p className="text-lg font-medium text-slate-900 dark:text-zinc-200">No tasks found</p>
                    <p className="text-sm text-slate-500 dark:text-zinc-400">Try searching for something else</p>
                </div>
            );
        }
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
                <div className="w-16 h-16 bg-slate-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                    <Inbox className="w-8 h-8 text-slate-400 dark:text-zinc-500" />
                </div>
                <p className="text-lg font-medium text-slate-900 dark:text-zinc-200">No tasks yet</p>
                <p className="text-sm text-slate-500 dark:text-zinc-400">Create a new task to get started</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {tasks.map((task) => (
                <div key={task.id} className="animate-fade-in">
                    <TaskItem task={task} />
                </div>
            ))}
        </div>
    );
};

export default TaskList;
