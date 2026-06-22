import api from './axiosConfig';

export const getTasks = async (params = {}) => {
  const res = await api.get('/api/tasks', { params });
  return res.data;
};

export const createTask = async (data) => {
  const res = await api.post('/api/tasks', data);
  return res.data;
};

export const updateTask = async (id, data) => {
  const res = await api.put(`/api/tasks/${id}`, data);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await api.delete(`/api/tasks/${id}`);
  return res.data;
};

export const toggleTaskStatus = async (id) => {
  const res = await api.patch(`/api/tasks/${id}/status`);
  return res.data;
};

export const reorderTasks = async (orderedIds) => {
  const res = await api.put('/api/tasks/reorder', { orderedIds });
  return res.data;
};
