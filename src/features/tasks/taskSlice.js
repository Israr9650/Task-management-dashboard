import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { taskAPI } from './taskAPI';

// Async Thunks for API interactions
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
    const response = await taskAPI.fetchTasks();
    return response;
});

export const addTask = createAsyncThunk('tasks/addTask', async (task) => {
    const response = await taskAPI.addTask(task);
    return response;
});

export const updateTask = createAsyncThunk('tasks/updateTask', async (task) => {
    const response = await taskAPI.updateTask(task);
    return response;
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async (taskId) => {
    await taskAPI.deleteTask(taskId);
    return taskId;
});

const initialState = {
    items: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    filter: 'all', // 'all' | 'completed' | 'pending'
    searchQuery: '',
};

const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },

    },
    extraReducers: (builder) => {
        builder
            // Fetch Tasks
            .addCase(fetchTasks.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchTasks.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchTasks.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            // Add Task
            .addCase(addTask.fulfilled, (state, action) => {
                state.items.unshift(action.payload); // Add new task to the top
            })
            // Update Task
            .addCase(updateTask.fulfilled, (state, action) => {
                const index = state.items.findIndex(task => task.id === action.payload.id);
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
            })
            // Delete Task
            .addCase(deleteTask.fulfilled, (state, action) => {
                state.items = state.items.filter(task => task.id !== action.payload);
            });
    },
});

export const { setFilter, setSearchQuery } = taskSlice.actions;

// Selectors
export const selectAllTasks = (state) => state.tasks.items;
export const selectTaskStatus = (state) => state.tasks.status;
export const selectFilter = (state) => state.tasks.filter;
export const selectSearchQuery = (state) => state.tasks.searchQuery;

// Complex selector for filtering and searching logic
export const selectFilteredTasks = (state) => {
    const { items, filter, searchQuery } = state.tasks;

    return items.filter(task => {
        // 1. Check status filter
        if (filter !== 'all' && task.status !== filter) return false;

        // 2. Check search query (case insensitive)
        if (searchQuery) {
            return task.title.toLowerCase().includes(searchQuery.toLowerCase());
        }

        return true;
    });
};

export default taskSlice.reducer;
