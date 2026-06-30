const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');

// @desc    Get all tasks for logged-in user
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, category, sort, search } = req.query;

  const filter = { user: req.user._id };

  if (status && status !== 'all') {
    if (status === 'overdue') {
      filter.status = { $ne: 'done' };
      filter.dueDate = { $lt: new Date() };
    } else {
      filter.status = status;
    }
  }
  if (priority && priority !== 'all') filter.priority = priority;
  if (category && category !== 'all') filter.category = category;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  let sortOption = { order: 1, createdAt: -1 };
  if (sort === 'dueDate') sortOption = { dueDate: 1 };
  if (sort === 'priority') {
    sortOption = { priority: -1 };
  }
  if (sort === 'title') sortOption = { title: 1 };
  if (sort === 'newest') sortOption = { createdAt: -1 };
  if (sort === 'oldest') sortOption = { createdAt: 1 };

  const tasks = await Task.find(filter).sort(sortOption);

  res.json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  const { title, description, priority, status, category, dueDate } = req.body;

  if (!title) {
    res.status(400);
    throw new Error('Task title is required');
  }

  // Set order to end of list
  const count = await Task.countDocuments({ user: req.user._id });

  const task = await Task.create({
    user: req.user._id,
    title,
    description,
    priority: priority || 'medium',
    status: status || 'todo',
    category: category || 'other',
    dueDate: dueDate || null,
    order: count,
  });

  res.status(201).json({
    success: true,
    data: task,
  });
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Ensure task belongs to the user
  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this task');
  }

  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    { ...req.body },
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    data: updatedTask,
  });
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to delete this task');
  }

  await task.deleteOne();

  res.json({
    success: true,
    message: 'Task deleted successfully',
    data: { id: req.params.id },
  });
});

// @desc    Toggle task status (quick complete)
// @route   PATCH /api/tasks/:id/status
// @access  Private
const toggleTaskStatus = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized');
  }

  task.status = task.status === 'done' ? 'todo' : 'done';
  await task.save();

  res.json({
    success: true,
    data: task,
  });
});

// @desc    Reorder tasks (drag & drop)
// @route   PUT /api/tasks/reorder
// @access  Private
const reorderTasks = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;

  if (!Array.isArray(orderedIds)) {
    res.status(400);
    throw new Error('orderedIds must be an array');
  }

  const bulkOps = orderedIds.map((id, index) => ({
    updateOne: {
      filter: { _id: id, user: req.user._id },
      update: { order: index },
    },
  }));

  await Task.bulkWrite(bulkOps);

  res.json({ success: true, message: 'Tasks reordered' });
});

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskStatus,
  reorderTasks,
};
