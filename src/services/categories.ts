import { api } from './api'

export const getCategories = async () => {
  try {
    const { data } = await api.get('categories')
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

export const createCategory = async (name: string, category_type: string) => {
  try {
    const { data } = await api.post('categories', { name, category_type })
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

export const deleteCategory = async (id: number) => {
  try {
    const { data } = await api.delete(`categories/${id}`)
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

export const updateCategory = async (id: number, name: string) => {
  try {
    const { data } = await api.put(`categories/${id}`, { name })
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

export const getCategoryById = async (id: number) => {
  try {
    const { data } = await api.get(`categories/${id}`)
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}