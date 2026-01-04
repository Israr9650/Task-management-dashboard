// Mock API service to simulate backend interactions
// Using localStorage to persist data across reloads for a better user experience

const STORAGE_KEY = 'task_dashboard_tasks';
const DELAY = 500; // Simulate network latency

const getStoredTasks = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
};

const setStoredTasks = (tasks) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const taskAPI = {
    // Fetch all tasks
    fetchTasks: () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(getStoredTasks());
            }, DELAY);
        });
    },

    // Add a new task
    addTask: (task) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const tasks = getStoredTasks();
                const newTask = { ...task, id: Date.now().toString(), status: 'pending' };
                const updatedTasks = [newTask, ...tasks]; // Add to top
                setStoredTasks(updatedTasks);
                resolve(newTask);
            }, DELAY);
        });
    },

    // Update a task (title or status)
    updateTask: (updatedTask) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const tasks = getStoredTasks();
                const newTasks = tasks.map(t => t.id === updatedTask.id ? updatedTask : t);
                setStoredTasks(newTasks);
                resolve(updatedTask);
            }, DELAY);
        });
    },

    // Delete a task
    deleteTask: (taskId) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const tasks = getStoredTasks();
                const newTasks = tasks.filter(t => t.id !== taskId);
                setStoredTasks(newTasks);
                resolve(taskId);
            }, DELAY);
        });
    }
};
