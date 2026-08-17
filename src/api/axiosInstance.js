import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8080/eshop/api',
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

