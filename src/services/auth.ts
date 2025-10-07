import { api } from './api'

export const login = async (email: string, password: string) => {
  try {
    const { data } = await api.post('login', { email, password })
    localStorage.setItem('token', data.token)
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

export const register = async (name: string, email: string, password: string) => {
  try {
    const { data } = await api.post('register', {name, email, password })
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

export const logout = async () => {
  localStorage.removeItem('token')
  window.location.reload()
}