import { useState, useRef, useEffect } from 'react';
import { useTasks } from '../../context/TaskContext';
import { getAlertTasks } from './NotificationService';

const NotificationBell = () => {
  const { tasks, updateFilters } = useTasks();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  const { overdue, dueToday, dueTomorrow } = getAlertTasks(tasks);
  const totalAlerts = overdue.length + dueToday.length + dueTomorrow.length;

  useEffect(() => {
    const handleClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleTaskClick = (status) => {
    if (status === 'overdue') {
      updateFilters({ status: 'overdue' });
    } else {
      updateFilters({ status: 'all' });
    }
    setOpen(false);
  };

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="notification-bell-wrapper" ref={panelRef}>
      <button
        className={`notification-bell-btn ${totalAlerts > 0 ? 'has-alerts' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        title={`${totalAlerts} task reminder${totalAlerts !== 1 ? 's' : ''}`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {totalAlerts > 0 && (
          <span className="notification-badge">{totalAlerts > 9 ? '9+' : totalAlerts}</span>
        )}
      </button>

      {open && (
        <div className="notification-panel">
          <div className="notification-panel-header">
            <span className="notification-panel-title">🔔 Reminders</span>
            <span className="notification-panel-count">{totalAlerts} task{totalAlerts !== 1 ? 's' : ''}</span>
          </div>

          {totalAlerts === 0 ? (
            <div className="notification-empty">
              <span>🎉</span>
              <p>You're all caught up!</p>
            </div>
          ) : (
            <div className="notification-list">
              {overdue.length > 0 && (
                <div className="notification-group">
                  <div className="notification-group-label overdue">⚠️ Overdue</div>
                  {overdue.map((task) => (
                    <button
                      key={task._id}
                      className="notification-item overdue"
                      onClick={() => handleTaskClick('overdue')}
                    >
                      <span className="notification-item-dot overdue" />
                      <div className="notification-item-content">
                        <span className="notification-item-title">{task.title}</span>
                        <span className="notification-item-date">Due {formatDate(task.dueDate)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {dueToday.length > 0 && (
                <div className="notification-group">
                  <div className="notification-group-label today">📋 Due Today</div>
                  {dueToday.map((task) => (
                    <button
                      key={task._id}
                      className="notification-item today"
                      onClick={() => handleTaskClick('today')}
                    >
                      <span className="notification-item-dot today" />
                      <div className="notification-item-content">
                        <span className="notification-item-title">{task.title}</span>
                        <span className="notification-item-date">Today</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {dueTomorrow.length > 0 && (
                <div className="notification-group">
                  <div className="notification-group-label tomorrow">⏰ Tomorrow</div>
                  {dueTomorrow.map((task) => (
                    <button
                      key={task._id}
                      className="notification-item tomorrow"
                      onClick={() => handleTaskClick('tomorrow')}
                    >
                      <span className="notification-item-dot tomorrow" />
                      <div className="notification-item-content">
                        <span className="notification-item-title">{task.title}</span>
                        <span className="notification-item-date">Tomorrow</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
