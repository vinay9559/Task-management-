import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTasks } from '../../context/TaskContext';
import TaskList from '../../components/Tasks/TaskList';
import TaskFilters from '../../components/Tasks/TaskFilters';
import TaskForm from '../../components/Tasks/TaskForm';

const StatCard = ({ icon, value, label, colorClass, delay }) => (
  <div className="stat-card" style={{ animationDelay: delay }}>
    <div className={`stat-icon ${colorClass}`}>{icon}</div>
    <div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const { stats } = useTasks();
  const [createOpen, setCreateOpen] = useState(false);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header dashboard-header">
        <div>
          <h1 className="page-title">
            {greeting()}, <span>{user?.name?.split(' ')[0]}!</span>
          </h1>
          <p className="page-subtitle">Here's what's on your plate today.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setCreateOpen(true)}
          id="create-task-btn"
        >
          ➕ New Task
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard icon="📋" value={stats.total} label="Total Tasks" colorClass="total" delay="0ms" />
        <StatCard icon="✅" value={stats.done} label="Completed" colorClass="done" delay="60ms" />
        <StatCard icon="🔄" value={stats.inProgress} label="In Progress" colorClass="progress" delay="120ms" />
        <StatCard icon="⚠️" value={stats.overdue} label="Overdue" colorClass="overdue" delay="180ms" />
      </div>

      {/* Filters */}
      <TaskFilters />

      {/* Task List */}
      <TaskList />

      {/* FAB */}
      <button
        className="fab"
        onClick={() => setCreateOpen(true)}
        aria-label="Create new task"
        title="Create new task"
        id="fab-create-task"
      >
        +
      </button>

      {/* Create Modal */}
      <TaskForm isOpen={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  );
};

export default Dashboard;
