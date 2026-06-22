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
        <div className="empty-icon">📝</div>
        <h3 className="empty-title">No tasks found</h3>
        <p className="empty-text">
          Create your first task using the + button below, or adjust your filters.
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
