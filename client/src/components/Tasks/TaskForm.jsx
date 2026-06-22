import { useState, useEffect } from 'react';
import Modal from '../UI/Modal';
import { useTasks } from '../../context/TaskContext';
import { format } from 'date-fns';

const DEFAULT_FORM = {
  title: '',
  description: '',
  priority: 'medium',
  status: 'todo',
  category: 'other',
  dueDate: '',
};

const TaskForm = ({ isOpen, onClose, task = null }) => {
  const { addTask, editTask } = useTasks();
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const isEdit = !!task;

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'medium',
        status: task.status || 'todo',
        category: task.category || 'other',
        dueDate: task.dueDate ? format(new Date(task.dueDate), 'yyyy-MM-dd') : '',
      });
    } else {
      setForm(DEFAULT_FORM);
    }
    setErrors({});
  }, [task, isOpen]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (form.title.length > 100) errs.title = 'Title must be under 100 characters';
    if (form.description.length > 500) errs.description = 'Description must be under 500 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    const payload = {
      ...form,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null,
    };

    const result = isEdit
      ? await editTask(task._id, payload)
      : await addTask(payload);

    setSaving(false);
    if (result.success) onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? '✏️ Edit Task' : '➕ Create New Task'}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? (
              <>
                <div className="spinner spinner-sm"
                  style={{ borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'white' }} />
                {isEdit ? 'Saving...' : 'Creating...'}
              </>
            ) : (
              isEdit ? '💾 Save Changes' : '✅ Create Task'
            )}
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label">Title *</label>
          <input
            type="text"
            name="title"
            className={`form-input ${errors.title ? 'error' : ''}`}
            placeholder="What needs to be done?"
            value={form.title}
            onChange={handleChange}
            autoFocus
            maxLength={100}
          />
          {errors.title && <p className="form-error">{errors.title}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className={`form-textarea ${errors.description ? 'error' : ''}`}
            placeholder="Add more details (optional)..."
            value={form.description}
            onChange={handleChange}
            rows={3}
            maxLength={500}
          />
          {errors.description && <p className="form-error">{errors.description}</p>}
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>
            {form.description.length}/500
          </p>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select name="priority" className="form-select" value={form.priority} onChange={handleChange}>
              <option value="low">🟢 Low</option>
              <option value="medium">🟡 Medium</option>
              <option value="high">🔴 High</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select name="status" className="form-select" value={form.status} onChange={handleChange}>
              <option value="todo">📝 To Do</option>
              <option value="in-progress">🔄 In Progress</option>
              <option value="done">✅ Done</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select name="category" className="form-select" value={form.category} onChange={handleChange}>
              <option value="work">💼 Work</option>
              <option value="personal">🏠 Personal</option>
              <option value="other">📌 Other</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input
              type="date"
              name="dueDate"
              className="form-input"
              value={form.dueDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default TaskForm;
