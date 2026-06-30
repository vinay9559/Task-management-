import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import * as taskApi from '../api/taskApi';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import { triggerConfetti } from '../utils/confetti';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    category: 'all',
    sort: 'order',
    search: '',
  });

  const fetchTasks = useCallback(async (params) => {
    setLoading(true);
    try {
      const res = await taskApi.getTasks(params);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const activeFilters = {};
      Object.entries(filters).forEach(([k, v]) => {
        if (v && v !== 'all' && v !== '') activeFilters[k] = v;
      });
      fetchTasks(activeFilters);
    } else {
      setTasks([]);
    }
  }, [isAuthenticated, filters, fetchTasks]);

  const addTask = useCallback(async (data) => {
    try {
      const res = await taskApi.createTask(data);
      setTasks((prev) => [res.data, ...prev]);
      toast.success('Task created! ✅');
      return { success: true, task: res.data };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create task';
      toast.error(msg);
      return { success: false };
    }
  }, []);

  const editTask = useCallback(async (id, data) => {
    try {
      const res = await taskApi.updateTask(id, data);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      toast.success('Task updated!');
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update task';
      toast.error(msg);
      return { success: false };
    }
  }, []);

  const removeTask = useCallback(async (id) => {
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success('Task deleted');
      return { success: true };
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete task');
      return { success: false };
    }
  }, []);

  const toggleStatus = useCallback(async (id) => {
    try {
      const res = await taskApi.toggleTaskStatus(id);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      if (res.data.status === 'done') {
        triggerConfetti();
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to update task status');
    }
  }, []);

  const reorder = useCallback(async (newTasks) => {
    const orderedIds = newTasks.map((t) => t._id);
    setTasks(newTasks); // optimistic update
    try {
      await taskApi.reorderTasks(orderedIds);
    } catch {
      toast.error('Failed to save order');
      fetchTasks({}); // rollback
    }
  }, [fetchTasks]);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  // Stats computed
  const stats = {
    total: tasks.length,
    done: tasks.filter((t) => t.status === 'done').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    overdue: tasks.filter(
      (t) =>
        t.status !== 'done' &&
        t.dueDate &&
        new Date(t.dueDate) < new Date()
    ).length,
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        filters,
        stats,
        fetchTasks,
        addTask,
        editTask,
        removeTask,
        toggleStatus,
        reorder,
        updateFilters,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used inside TaskProvider');
  return ctx;
};
