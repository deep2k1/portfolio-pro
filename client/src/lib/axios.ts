import axios from 'axios'
import type { ContactForm, ApiResponse } from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

export const submitContact = async (data: ContactForm): Promise<ApiResponse> => {
  const res = await api.post<ApiResponse>('/contact', data)
  return res.data
}

export default api
