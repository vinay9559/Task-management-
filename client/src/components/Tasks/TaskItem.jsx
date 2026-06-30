import { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import Badge, { DueDateBadge } from '../UI/Badge';
import ConfirmDialog from '../UI/ConfirmDialog';
import CalendarButton from './CalendarButton';
import { useTasks } from '../../context/TaskContext';

const TaskItem = ({ task, index, onEdit }) => {
  const { toggleStatus, removeTask } = useTasks();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await removeTask(task._id);
    setDeleting(false);
    setConfirmOpen(false);
  };

  const handleToggle = () => toggleStatus(task._id);

  return (
    <>
      <Draggable draggableId={task._id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            className={`task-item priority-${task.priority} ${task.status === 'done' ? 'done' : ''}`}
            style={{
              ...provided.draggableProps.style,
              boxShadow: snapshot.isDragging ? 'var(--shadow-lg)' : undefined,
              opacity: snapshot.isDragging ? 0.95 : 1,
            }}
          >
            {/* Drag Handle */}
            <span className="task-drag-handle" {...provided.dragHandleProps} title="Drag to reorder">
              ⠿
            </span>

            {/* Checkbox */}
            <button
              className={`task-checkbox ${task.status === 'done' ? 'checked' : ''}`}
              onClick={handleToggle}
              aria-label="Toggle task completion"
              title={task.status === 'done' ? 'Mark as incomplete' : 'Mark as complete'}
            >
              {task.status === 'done' && '✓'}
            </button>

            {/* Content */}
            <div className="task-content">
              <div className="task-title">{task.title}</div>
              {task.description && (
                <div className="task-description">{task.description}</div>
              )}

              {/* Individual task progress graph */}
              <div className="task-individual-progress" style={{ margin: '8px 0', display: 'flex', alignItems: 'center', gap: '8px', maxWidth: '200px' }}>
                <div style={{ flex: 1, height: '4px', background: 'var(--bg-input)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{
                    width: task.status === 'done' ? '100%' : task.status === 'in-progress' ? '50%' : '0%',
                    height: '100%',
                    background: task.status === 'done' ? 'var(--gradient-success)' : task.status === 'in-progress' ? 'linear-gradient(90deg, var(--color-warning), var(--color-accent))' : 'transparent',
                    borderRadius: '2px',
                    transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                  }} />
                </div>
                <span style={{ fontSize: '0.7rem', fontWeight: '700', color: task.status === 'done' ? 'var(--color-success)' : task.status === 'in-progress' ? 'var(--color-warning)' : 'var(--text-muted)' }}>
                  {task.status === 'done' ? '100%' : task.status === 'in-progress' ? '50%' : '0%'}
                </span>
              </div>

              <div className="task-meta">
                <Badge type="priority" value={task.priority} />
                <Badge type="status" value={task.status} />
                <Badge type="category" value={task.category} />
                <DueDateBadge date={task.dueDate} status={task.status} />
              </div>
            </div>

            {/* Actions */}
            <div className="task-actions">
              <CalendarButton task={task} />
              <button
                className="task-action-btn edit"
                onClick={() => onEdit(task)}
                title="Edit task"
                aria-label="Edit task"
              >
                ✏️
              </button>
              <button
                className="task-action-btn delete"
                onClick={() => setConfirmOpen(true)}
                title="Delete task"
                aria-label="Delete task"
              >
                🗑️
              </button>
            </div>
          </div>
        )}
      </Draggable>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Task?"
        message={`"${task.title}" will be permanently deleted.`}
      />
    </>
  );
};

export default TaskItem;
