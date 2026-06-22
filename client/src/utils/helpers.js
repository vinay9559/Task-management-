import { format, isToday, isTomorrow, isPast, differenceInDays } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return null;
  const d = new Date(date);
  if (isToday(d)) return 'Today';
  if (isTomorrow(d)) return 'Tomorrow';
  return format(d, 'MMM d, yyyy');
};

export const getDueDateStatus = (date, status) => {
  if (!date || status === 'done') return 'normal';
  const d = new Date(date);
  if (isPast(d)) return 'overdue';
  if (differenceInDays(d, new Date()) <= 2) return 'soon';
  return 'normal';
};

export const getInitials = (name = '') => {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
};

export const priorityOrder = { high: 3, medium: 2, low: 1 };

export const capitalize = (str = '') =>
  str.charAt(0).toUpperCase() + str.slice(1);
