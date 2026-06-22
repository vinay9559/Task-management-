import api from './axiosConfig';

export const register = async (data) => {
  const res = await api.post('/api/auth/register', data);
  return res.data;
};

export const login = async (data) => {
  const res = await api.post('/api/auth/login', data);
  return res.data;
};

export const getMe = async () => {
  const res = await api.get('/api/auth/me');
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await api.put('/api/auth/profile', data);
  return res.data;
};
