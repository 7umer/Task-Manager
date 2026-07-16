import client from './client';

export const listTasks = (params = {}) => client.get('/tasks/', { params });
export const createTask = (payload) => client.post('/tasks/', payload);
export const updateTask = (id, payload) => client.put(`/tasks/${id}/`, payload);
export const patchTask = (id, payload) => client.patch(`/tasks/${id}/`, payload);
export const deleteTask = (id) => client.delete(`/tasks/${id}/`);
