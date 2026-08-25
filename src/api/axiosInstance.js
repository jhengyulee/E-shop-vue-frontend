import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('[API Error]:', error)
    return Promise.reject(error)  
  }
)

export default axiosInstance

