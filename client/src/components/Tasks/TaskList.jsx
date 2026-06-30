import { useState } from 'react';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import Spinner from '../UI/Spinner';
import { useTasks } from '../../context/TaskContext';

const TaskList = () => {
  const { tasks, loading, reorder } = useTasks();
  const [editTask, setEditTask] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    if (result.destination.index === result.source.index) return;
    const reordered = Array.from(tasks);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    reorder(reordered);
  };

  const handleEdit = (task) => {
    setEditTask(task);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditTask(null);
  };

  if (loading) return <Spinner />;

  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <div className="empty-illustration-container">
          <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="empty-svg">
            <defs>
              <linearGradient id="clipboardGrad" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--color-primary-light)" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0.8"/>
              </linearGradient>
              <linearGradient id="checkGrad" x1="0" y1="0" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#10b981"/>
                <stop offset="100%" stopColor="#059669"/>
              </linearGradient>
            </defs>

            <rect x="35" y="30" width="90" height="110" rx="16" fill="var(--bg-card)" stroke="url(#clipboardGrad)" strokeWidth="2.5" className="floating-illustration" />
            
            <path d="M65 20H95C98.3137 20 101 22.6863 101 26V32H59V26C59 22.6863 61.6863 20 65 20Z" fill="var(--text-muted)" opacity="0.6"/>
            <rect x="72" y="16" width="16" height="8" rx="4" fill="var(--color-accent)" />
            
            <rect x="52" y="52" width="12" height="12" rx="3" fill="url(#checkGrad)" />
            <path d="M55 58L57 60L61 55" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="72" y="56" width="38" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.4" />
            
            <rect x="52" y="76" width="12" height="12" rx="3" fill="var(--bg-input)" stroke="var(--border-color)" strokeWidth="1.5" />
            <rect x="72" y="80" width="46" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.3" />

            <rect x="52" y="100" width="12" height="12" rx="3" fill="var(--bg-input)" stroke="var(--border-color)" strokeWidth="1.5" />
            <rect x="72" y="104" width="28" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.3" />

            <circle cx="25" cy="45" r="4" fill="var(--color-accent)" opacity="0.8" className="pulse-slow" />
            <circle cx="135" cy="115" r="6" fill="var(--color-primary)" opacity="0.6" className="pulse-fast" />
            <path d="M130 55L133 60L138 61L134 65L135 70L130 67L125 70L126 65L122 61L127 60L130 55Z" fill="var(--color-warning)" opacity="0.7" className="spin-slow" />
          </svg>
        </div>
        <h3 className="empty-title">No tasks found</h3>
        <p className="empty-text">
          Create your first task using the + button, or clear some filters to see more tasks.
        </p>
      </div>
    );
  }

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="task-list">
          {(provided) => (
            <div
              className="task-list"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {tasks.map((task, index) => (
                <TaskItem
                  key={task._id}
                  task={task}
                  index={index}
                  onEdit={handleEdit}
                />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <TaskForm isOpen={formOpen} onClose={handleFormClose} task={editTask} />
    </>
  );
};

export default TaskList;
