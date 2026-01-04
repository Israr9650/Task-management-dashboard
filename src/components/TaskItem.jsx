import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { updateTask, deleteTask } from '../features/tasks/taskSlice';
import { Trash2, Edit2, Check, X, CheckCircle2, Circle } from 'lucide-react';
import clsx from 'clsx';

const TaskItem = ({ task }) => {
    const dispatch = useDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleToggleStatus = () => {
        dispatch(updateTask({
            ...task,
            status: task.status === 'completed' ? 'pending' : 'completed'
        }));
    };

    const handleDelete = () => {
        if (window.confirm('Delete this task?')) {
            dispatch(deleteTask(task.id));
        }
    };

    const handleSaveEdit = () => {
        if (editTitle.trim() && editTitle !== task.title) {
            dispatch(updateTask({ ...task, title: editTitle.trim() }));
        }
        setIsEditing(false);
    };

    const isCompleted = task.status === 'completed';

    return (
        <div className={clsx(
            "group relative transition-all duration-300 ease-out",
            "bg-white dark:bg-zinc-900 rounded-xl p-5 mb-3",
            "border border-slate-100 dark:border-zinc-800 shadow-sm hover:shadow-md",
            "border-l-4",
            isCompleted
                ? "border-l-emerald-400 bg-slate-50/50 dark:bg-zinc-900/50 opacity-75"
                : "border-l-violet-500 hover:translate-x-1"
        )}>
            <div className="flex items-center gap-4">
                {/* Status Icon */}
                <button
                    onClick={handleToggleStatus}
                    className={clsx(
                        "flex-shrink-0 transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 rounded-full",
                        isCompleted ? "text-emerald-500" : "text-slate-300 hover:text-violet-500 dark:hover:text-violet-400"
                    )}
                >
                    {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 fill-emerald-50 dark:fill-emerald-900/20" strokeWidth={2} />
                    ) : (
                        <Circle className="w-6 h-6" strokeWidth={2} />
                    )}
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    {isEditing ? (
                        <div className="flex items-center gap-2 animate-in fade-in zoom-in-95 duration-200">
                            <input
                                ref={inputRef}
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                                className="w-full px-3 py-1.5 bg-white dark:bg-zinc-950 border border-violet-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 text-slate-900 dark:text-white text-base font-medium"
                            />
                            <button onClick={handleSaveEdit} className="p-1.5 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors">
                                <Check size={18} />
                            </button>
                            <button onClick={() => setIsEditing(false)} className="p-1.5 text-rose-600 bg-rose-50 dark:bg-rose-900/30 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors">
                                <X size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="relative">
                            <h3
                                onClick={handleToggleStatus}
                                className={clsx(
                                    "text-base font-semibold transition-all duration-300 cursor-pointer select-none truncate pr-20",
                                    isCompleted
                                        ? "text-slate-400 line-through decoration-slate-300 dark:decoration-zinc-700"
                                        : "text-slate-800 dark:text-zinc-100 group-hover:text-violet-900 dark:group-hover:text-violet-100"
                                )}
                            >
                                {task.title}
                            </h3>
                            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-0.5 font-medium">To-do</p>
                        </div>
                    )}
                </div>

                {/* Actions */}
                {!isEditing && (
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 ease-in-out absolute right-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm pl-2 rounded-l-xl shadow-sm border border-transparent hover:border-slate-100 dark:hover:border-zinc-800 sm:relative sm:bg-transparent sm:shadow-none sm:border-0 sm:right-auto sm:opacity-0 sm:group-hover:opacity-100">
                        <button
                            onClick={() => setIsEditing(true)}
                            className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/30 rounded-lg transition-colors"
                            title="Edit"
                        >
                            <Edit2 size={16} />
                        </button>
                        <button
                            onClick={handleDelete}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                            title="Delete"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskItem;
