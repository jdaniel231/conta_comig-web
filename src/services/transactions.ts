import { api } from './api';

export async function getTransactions() {
  const response = await api.get('/transactions');
  return response.data;
}

export async function createTransaction(data: { description: string; category_id: string; date: string; amout: number, payment_method_id: string }) {
  const response = await api.post('/transactions', data);
  return response.data;
}

export async function updateTransaction(id: number, data: { description: string; category: string; type: string; amout: number, payment_method_id: string }) {
  const response = await api.put(`/transactions/${id}`, data);
  return response.data;
}

export async function deleteTransaction(id: number) {
  const response = await api.delete(`/transactions/${id}`);
  return response.data;
}

export async function getTransaction(id: number) {
  const response = await api.get(`/transactions/${id}`);
  return response.data;
}