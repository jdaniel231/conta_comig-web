import { api } from './api';

export const getPaymentMethods = async () => {
  try {
    const { data } = await api.get('payment_methods');
    return data;
  } catch (error) {
    console.error('Erro ao buscar métodos de pagamento:', error);
    throw error;
  }
}
export const getPaymentMethod = async (id: number) => {
  try {
    const { data } = await api.get(`payment_methods/${id}`);
    return data;
  } catch (error) {
    console.error('Erro ao buscar método de pagamento:', error);
    throw error;
  }
}
 export const createPaymentMethod = async (name: string, payment_type: string) => {
    try {
      const { data } = await api.post('payment_methods', { name, payment_type });
      return data;
    } catch (error) {
      console.error('Erro ao criar método de pagamento:', error);
      throw error;
    }
  }
  
  export const updatePaymentMethod = async (id: number, name: string, payment_type: string) => {
    try {
      const { data } = await api.put(`payment_methods/${id}`, { name, payment_type });
      return data;
    } catch (error) {
      console.error('Erro ao atualizar método de pagamento:', error);
      throw error;
    }
  }
  
  export const deletePaymentMethod = async (id: number) => {
    try {
      await api.delete(`payment_methods/${id}`);
    } catch (error) {
      console.error('Erro ao excluir método de pagamento:', error);
      throw error;
    }
  }