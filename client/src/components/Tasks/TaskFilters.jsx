import { useTasks } from '../../context/TaskContext';

const TaskFilters = () => {
  const { filters, updateFilters } = useTasks();

  const handleChange = (key, value) => updateFilters({ [key]: value });

  return (
    <div className="controls-bar">
      <div className="search-wrapper">
        <span className="input-icon" style={{ left: 12, top: '50%', transform: 'translateY(-50%)', position: 'absolute' }}>
          🔍
        </span>
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) => handleChange('search', e.target.value)}
          id="task-search"
        />
      </div>

      <select
        className="filter-select"
        value={filters.status}
        onChange={(e) => handleChange('status', e.target.value)}
        aria-label="Filter by status"
      >
        <option value="all">All Status</option>
        <option value="todo">📝 To Do</option>
        <option value="in-progress">🔄 In Progress</option>
        <option value="done">✅ Done</option>
        <option value="overdue">⚠️ Overdue</option>
      </select>

      <select
        className="filter-select"
        value={filters.priority}
        onChange={(e) => handleChange('priority', e.target.value)}
        aria-label="Filter by priority"
      >
        <option value="all">All Priority</option>
        <option value="high">🔴 High</option>
        <option value="medium">🟡 Medium</option>
        <option value="low">🟢 Low</option>
      </select>

      <select
        className="filter-select"
        value={filters.category}
        onChange={(e) => handleChange('category', e.target.value)}
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        <option value="work">💼 Work</option>
        <option value="personal">🏠 Personal</option>
        <option value="other">📌 Other</option>
      </select>

      <select
        className="filter-select"
        value={filters.sort}
        onChange={(e) => handleChange('sort', e.target.value)}
        aria-label="Sort tasks"
      >
        <option value="order">📌 Custom Order</option>
        <option value="newest">🆕 Newest First</option>
        <option value="oldest">📅 Oldest First</option>
        <option value="dueDate">⏰ Due Date</option>
        <option value="priority">🔴 Priority</option>
        <option value="title">🔤 Alphabetical</option>
      </select>
    </div>
  );
};

export default TaskFilters;
