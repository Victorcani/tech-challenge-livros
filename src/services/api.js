// src/services/api.js
import axios from 'axios'
export const api = axios.create({ baseURL: 'http://127.0.0.1:9090' })
export const LivrosAPI = {
  list: () => api.get('/livros'),
  get:  (id) => api.get(`/livros/${id}`),
  create: (data) => api.post('/livros', data),
  update: (id, data) => api.put(`/livros/${id}`, data),
  remove: (id) => api.delete(`/livros/${id}`),
}
