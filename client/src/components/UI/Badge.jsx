import { capitalize } from '../../utils/helpers';

const Badge = ({ type, value }) => {
  const cls = `badge badge-${type}-${value}`;
  const labels = {
    'in-progress': 'In Progress',
    todo: 'To Do',
    done: 'Done',
  };
  return (
    <span className={cls}>
      {labels[value] || capitalize(value)}
    </span>
  );
};

export const DueDateBadge = ({ date, status }) => {
  if (!date) return null;
  const d = new Date(date);
  const now = new Date();
  const isPast = d < now && status !== 'done';
  const isSoon = !isPast && (d - now) / (1000 * 60 * 60 * 24) <= 2;
  const cls = `badge badge-due${isPast ? ' overdue' : isSoon ? ' soon' : ''}`;
  const label = isPast ? '⚠ Overdue' : isSoon ? '⏰ Soon' : '';
  const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <span className={cls}>
      📅 {label ? `${label} · ` : ''}{dateStr}
    </span>
  );
};

export default Badge;
