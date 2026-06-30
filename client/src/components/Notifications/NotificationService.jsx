import { useEffect, useRef, useCallback } from 'react';
import { useTasks } from '../../context/TaskContext';

const NOTIFIED_KEY = 'taskflow_notified_ids';

const getNotifiedIds = () => {
  try {
    return JSON.parse(localStorage.getItem(NOTIFIED_KEY) || '[]');
  } catch {
    return [];
  }
};

const addNotifiedId = (id, type) => {
  const key = `${id}_${type}`;
  const ids = getNotifiedIds();
  if (!ids.includes(key)) {
    ids.push(key);
    localStorage.setItem(NOTIFIED_KEY, JSON.stringify(ids));
  }
};

const wasNotified = (id, type) => {
  return getNotifiedIds().includes(`${id}_${type}`);
};

const NotificationService = () => {
  const { tasks } = useTasks();
  const permissionRef = useRef(Notification?.permission || 'default');

  // Request permission on mount
  useEffect(() => {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'default') {
      Notification.requestPermission().then((perm) => {
        permissionRef.current = perm;
      });
    } else {
      permissionRef.current = Notification.permission;
    }
  }, []);

  const checkAndNotify = useCallback(() => {
    if (permissionRef.current !== 'granted') return;
    if (!tasks || tasks.length === 0) return;

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(todayStart);
    todayEnd.setDate(todayEnd.getDate() + 1);

    tasks.forEach((task) => {
      if (task.status === 'done' || !task.dueDate) return;

      const due = new Date(task.dueDate);

      // Overdue
      if (due < todayStart && !wasNotified(task._id, 'overdue')) {
        new Notification('⚠️ Overdue Task!', {
          body: `"${task.title}" was due ${due.toLocaleDateString()}`,
          icon: '/favicon.svg',
          tag: `overdue-${task._id}`,
        });
        addNotifiedId(task._id, 'overdue');
      }

      // Due today
      if (due >= todayStart && due < todayEnd && !wasNotified(task._id, 'today')) {
        new Notification('📋 Task Due Today!', {
          body: `"${task.title}" is due today`,
          icon: '/favicon.svg',
          tag: `today-${task._id}`,
        });
        addNotifiedId(task._id, 'today');
      }
    });
  }, [tasks]);

  // Check every 60 seconds
  useEffect(() => {
    checkAndNotify(); // immediate check
    const interval = setInterval(checkAndNotify, 60000);
    return () => clearInterval(interval);
  }, [checkAndNotify]);

  return null; // invisible service
};

export default NotificationService;

/** Helper: get tasks needing attention (for use in NotificationBell) */
export const getAlertTasks = (tasks) => {
  if (!tasks || tasks.length === 0) return { overdue: [], dueToday: [], dueTomorrow: [] };

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrowStart = new Date(todayStart);
  tomorrowStart.setDate(tomorrowStart.getDate() + 1);
  const dayAfterTomorrow = new Date(tomorrowStart);
  dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);

  const overdue = [];
  const dueToday = [];
  const dueTomorrow = [];

  tasks.forEach((task) => {
    if (task.status === 'done' || !task.dueDate) return;
    const due = new Date(task.dueDate);

    if (due < todayStart) overdue.push(task);
    else if (due >= todayStart && due < tomorrowStart) dueToday.push(task);
    else if (due >= tomorrowStart && due < dayAfterTomorrow) dueTomorrow.push(task);
  });

  return { overdue, dueToday, dueTomorrow };
};
