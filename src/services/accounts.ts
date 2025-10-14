import { api } from './api';

export const getAccounts =  async () => {
  try {
    const { data } = await api.get('accounts');
    return data;
  } catch (error) {
    console.error('Erro ao buscar contas:', error);
    throw error;
  }
}

export const getAccount = async (id: number) => {
  try {
    const { data } = await api.get(`accounts/${id}`);
    return data;
  } catch (error) {
    console.error('Erro ao buscar conta:', error);
    throw error;
  }
}

 export const createAccount = async (name: string) => {
    try {
      const { data } = await api.post('accounts', { name });
      return data;
    } catch (error) {
      console.error('Erro ao criar conta:', error);
      throw error;
    }
  }


  export const updateAccount = async (id: number, name: string) => {
    try {
      const { data } = await api.put(`accounts/${id}`, { name });
      return data;
    } catch (error) {
      console.error('Erro ao atualizar conta:', error);
      throw error;
    }
  }

  export const deleteAccount = async (id: number) => {
    try {
      await api.delete(`accounts/${id}`);
    } catch (error) {
      console.error('Erro ao excluir conta:', error);
      throw error;
    }
  }