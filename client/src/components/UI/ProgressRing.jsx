import { useTasks } from '../../context/TaskContext';

const ProgressRing = () => {
  const { stats } = useTasks();
  const total = stats.total || 0;
  const completed = stats.done || 0;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Ring dimensions
  const size = 40;
  const strokeWidth = 3.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  // Dynamic color based on progress
  const getColor = () => {
    if (total === 0) return '#94a3b8'; // muted grey
    if (percent >= 80) return '#10b981'; // green
    if (percent >= 50) return '#f59e0b'; // amber
    if (percent >= 25) return '#f97316'; // orange
    return '#ef4444'; // red
  };

  const getGlow = () => {
    if (total === 0) return 'none';
    if (percent >= 80) return '0 0 8px rgba(16,185,129,0.4)';
    if (percent >= 50) return '0 0 8px rgba(245,158,11,0.4)';
    if (percent >= 25) return '0 0 8px rgba(249,115,22,0.4)';
    return '0 0 8px rgba(239,68,68,0.4)';
  };

  const color = getColor();

  return (
    <div
      className="progress-ring-wrapper"
      title={`${completed}/${total} tasks completed (${percent}%)`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="progress-ring-svg"
        style={{ filter: `drop-shadow(${getGlow()})` }}
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-color)"
          strokeWidth={strokeWidth}
          opacity="0.5"
        />
        {/* Progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="progress-ring-circle"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="progress-ring-label" style={{ color }}>
        {total === 0 ? '—' : `${completed}`}
      </span>
    </div>
  );
};

export default ProgressRing;
