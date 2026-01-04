import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import ProgressDashboard from './components/ProgressDashboard';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Layout>
          <div className="flex flex-col gap-8">
            <header className="text-center sm:text-left space-y-2">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                My Tasks
              </h2>
              <p className="text-slate-500 dark:text-zinc-400">
                Manage your daily goals and track productivity.
              </p>
            </header>

            <ProgressDashboard />
            <TaskInput />

            <section className="space-y-6">
              <FilterBar />
              <TaskList />
            </section>
          </div>
        </Layout>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
