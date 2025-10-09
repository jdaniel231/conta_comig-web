import { api } from './api';

export async function getTrasactions() {
  const response = await api.get('/transactions');
  return response.data;
}

export async function createTrasaction(data: { description: string; category: string; type: string; value: number }) {
  const response = await api.post('/transactions', data);
  return response.data;
}

export async function updateTrasaction(id: number, data: { description: string; category: string; type: string; value: number }) {
  const response = await api.put(`/transactions/${id}`, data);
  return response.data;
}

export async function deleteTrasaction(id: number) {
  const response = await api.delete(`/transactions/${id}`);
  return response.data;
}

export async function getTrasaction(id: number) {
  const response = await api.get(`/transactions/${id}`);
  return response.data;
}