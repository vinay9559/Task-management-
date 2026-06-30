import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import TaskList from '../components/Tasks/TaskList';
import TaskFilters from '../components/Tasks/TaskFilters';
import TaskForm from '../components/Tasks/TaskForm';

const StatCard = ({ icon, value, label, colorClass, delay, onClick, active }) => (
  <div 
    className={`stat-card ${active ? 'active' : ''}`} 
    style={{ animationDelay: delay, cursor: 'pointer' }}
    onClick={onClick}
    role="button"
    tabIndex="0"
    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { onClick(); } }}
  >
    <div className={`stat-icon ${colorClass}`}>{icon}</div>
    <div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, stats, filters, updateFilters } = useTasks();
  const [createOpen, setCreateOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateString = currentTime.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });


  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const handleStatClick = (status) => {
    updateFilters({ status });
  };

  const totalCount = stats.total || 0;
  const completedCount = stats.done || 0;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Category statistics calculations
  const categoryStats = {
    work: tasks.filter(t => t.category === 'work').length,
    personal: tasks.filter(t => t.category === 'personal').length,
    other: tasks.filter(t => t.category === 'other').length,
  };

  const totalCat = categoryStats.work + categoryStats.personal + categoryStats.other;
  const workPercent = totalCat > 0 ? Math.round((categoryStats.work / totalCat) * 100) : 0;
  const personalPercent = totalCat > 0 ? Math.round((categoryStats.personal / totalCat) * 100) : 0;
  const otherPercent = totalCat > 0 ? 100 - workPercent - personalPercent : 0;

  // Priority statistics calculations
  const priorityStats = {
    high: tasks.filter(t => t.priority === 'high').length,
    medium: tasks.filter(t => t.priority === 'medium').length,
    low: tasks.filter(t => t.priority === 'low').length,
  };
  const maxPriorityCount = Math.max(priorityStats.high, priorityStats.medium, priorityStats.low, 1);

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            <h1 className="page-title">
              {greeting()}, <span>{user?.name?.split(' ')[0]}!</span>
            </h1>
            <p className="page-subtitle">Here's what's on your plate today.</p>
          </div>

          {/* Glassmorphic Real-Time Clock */}
          <div className="dashboard-clock" style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-md)',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: 'var(--shadow-sm)',
            backdropFilter: 'blur(8px)'
          }}>
            <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--color-primary)', fontFamily: 'monospace', letterSpacing: '0.5px' }}>
              🕒 {timeString}
            </span>
            <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', borderLeft: '1px solid var(--border-color)', paddingLeft: '12px' }}>
              {dateString}
            </span>
          </div>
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
        <StatCard 
          icon="📋" 
          value={stats.total} 
          label="Total Tasks" 
          colorClass="total" 
          delay="0ms" 
          onClick={() => handleStatClick('all')}
          active={filters.status === 'all'}
        />
        <StatCard 
          icon="✅" 
          value={stats.done} 
          label="Completed" 
          colorClass="done" 
          delay="60ms" 
          onClick={() => handleStatClick('done')}
          active={filters.status === 'done'}
        />
        <StatCard 
          icon="🔄" 
          value={stats.inProgress} 
          label="In Progress" 
          colorClass="progress" 
          delay="120ms" 
          onClick={() => handleStatClick('in-progress')}
          active={filters.status === 'in-progress'}
        />
        <StatCard 
          icon="⚠️" 
          value={stats.overdue} 
          label="Overdue" 
          colorClass="overdue" 
          delay="180ms" 
          onClick={() => handleStatClick('overdue')}
          active={filters.status === 'overdue'}
        />
      </div>

      {/* Interactive Progress Tracking & Visual Charts */}
      {totalCount > 0 && (
        <div className="progress-banner">
          <div className="progress-banner-header">
            <span className="progress-banner-title">🎯 Tasks Progress Tracker</span>
            <span className="progress-banner-percent">{progressPercent}% Completed</span>
          </div>
          <div className="progress-bar-track" style={{ marginBottom: '16px' }}>
            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
          </div>

          {/* Stacked Individual Status Breakdown Graph */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px dashed var(--border-color)', paddingTop: '14px', marginTop: '10px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)' }}>📊 Detailed Status Breakdown</span>
            <div className="status-breakdown-bar" style={{ display: 'flex', height: '10px', borderRadius: '5px', overflow: 'hidden', background: 'var(--bg-input)', border: '1px solid rgba(0, 0, 0, 0.03)' }}>
              {stats.total - stats.done - stats.inProgress > 0 && (
                <div style={{
                  width: `${((stats.total - stats.done - stats.inProgress) / totalCount) * 100}%`,
                  background: 'var(--gradient-primary)',
                  height: '100%',
                  transition: 'width 0.4s ease'
                }} title={`${stats.total - stats.done - stats.inProgress} To Do`} />
              )}
              {stats.inProgress > 0 && (
                <div style={{
                  width: `${(stats.inProgress / totalCount) * 100}%`,
                  background: 'linear-gradient(90deg, #f59e0b, #ea580c)',
                  height: '100%',
                  transition: 'width 0.4s ease'
                }} title={`${stats.inProgress} In Progress`} />
              )}
              {stats.done > 0 && (
                <div style={{
                  width: `${(stats.done / totalCount) * 100}%`,
                  background: 'var(--gradient-success)',
                  height: '100%',
                  transition: 'width 0.4s ease'
                }} title={`${stats.done} Done`} />
              )}
            </div>
            
            <div className="status-breakdown-labels" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }} />
                To Do: {stats.total - stats.done - stats.inProgress}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-warning)' }} />
                In Progress: {stats.inProgress}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-success)' }} />
                Completed: {stats.done}
              </span>
            </div>
          </div>

          {/* Visual Analytics Section (Pie Chart & Bar Chart) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            borderTop: '1px dashed var(--border-color)',
            paddingTop: '18px',
            marginTop: '14px'
          }}>
            {/* Category Pie (Donut) Chart */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)' }}>📁 Task Category Distribution</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                {/* Donut Chart visual */}
                <div style={{
                  position: 'relative',
                  width: '90px',
                  height: '90px',
                  flexShrink: 0
                }}>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: totalCat > 0
                      ? `conic-gradient(var(--color-info) 0% ${workPercent}%, var(--color-accent) ${workPercent}% ${workPercent + personalPercent}%, var(--text-muted) ${workPercent + personalPercent}% 100%)`
                      : 'var(--bg-input)',
                    transition: 'background 0.5s ease',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                  }} />
                  {/* Donut Center Hole */}
                  <div style={{
                    position: 'absolute',
                    inset: '18px',
                    borderRadius: '50%',
                    background: 'var(--bg-card)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    color: 'var(--text-primary)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
                  }}>
                    <span style={{ fontSize: '1rem', lineHeight: '1' }}>{totalCat}</span>
                    <span style={{ fontSize: '0.55rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Tasks</span>
                  </div>
                </div>

                {/* Pie Chart Legend */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem', fontWeight: '600' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'var(--color-info)' }} />
                    <span style={{ color: 'var(--text-primary)' }}>Work:</span>
                    <span style={{ color: 'var(--text-muted)' }}>{categoryStats.work} ({workPercent}%)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'var(--color-accent)' }} />
                    <span style={{ color: 'var(--text-primary)' }}>Personal:</span>
                    <span style={{ color: 'var(--text-muted)' }}>{categoryStats.personal} ({personalPercent}%)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'var(--text-muted)' }} />
                    <span style={{ color: 'var(--text-primary)' }}>Other:</span>
                    <span style={{ color: 'var(--text-muted)' }}>{categoryStats.other} ({otherPercent}%)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Priority Bar Chart */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-secondary)' }}>⚡ Task Priority Distribution</span>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px', height: '90px', paddingBottom: '6px', paddingLeft: '10px' }}>
                {/* Low Priority Bar */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', flex: 1, height: '100%', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)' }}>{priorityStats.low}</span>
                  <div style={{
                    width: '24px',
                    height: `${(priorityStats.low / maxPriorityCount) * 60}px`,
                    background: 'var(--gradient-success)',
                    borderRadius: '4px 4px 0 0',
                    transition: 'height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: '0 2px 6px rgba(16,185,129,0.2)'
                  }} />
                  <span style={{ fontSize: '0.65rem', fontWeight: '700', color: 'var(--text-secondary)' }}>Low</span>
                </div>

                {/* Medium Priority Bar */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', flex: 1, height: '100%', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)' }}>{priorityStats.medium}</span>
                  <div style={{
                    width: '24px',
                    height: `${(priorityStats.medium / maxPriorityCount) * 60}px`,
                    background: 'linear-gradient(135deg, var(--color-warning), #ea580c)',
                    borderRadius: '4px 4px 0 0',
                    transition: 'height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: '0 2px 6px rgba(245,158,11,0.2)'
                  }} />
                  <span style={{ fontSize: '0.65rem', fontWeight: '700', color: 'var(--text-secondary)' }}>Med</span>
                </div>

                {/* High Priority Bar */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', flex: 1, height: '100%', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)' }}>{priorityStats.high}</span>
                  <div style={{
                    width: '24px',
                    height: `${(priorityStats.high / maxPriorityCount) * 60}px`,
                    background: 'var(--gradient-danger)',
                    borderRadius: '4px 4px 0 0',
                    transition: 'height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: '0 2px 6px rgba(239,68,68,0.2)'
                  }} />
                  <span style={{ fontSize: '0.65rem', fontWeight: '700', color: 'var(--text-secondary)' }}>High</span>
                </div>
              </div>
            </div>
          </div>

          <p className="progress-banner-caption" style={{ marginTop: '16px' }}>
            {progressPercent === 100 
              ? "🎉 Excellent work! You've crushed all your current tasks!" 
              : progressPercent >= 75 
              ? "🚀 Almost there! Just a couple more tasks to go!" 
              : progressPercent >= 50 
              ? "👍 Halfway mark passed! You are doing great!" 
              : progressPercent > 0 
              ? "💪 Good start! Let's keep building momentum!" 
              : "📝 Ready to take on the day? Let's check off that first task!"}
          </p>
        </div>
      )}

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
