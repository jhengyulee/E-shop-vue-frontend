import axiosInstance from './axiosInstance'

export const authApi = {
  login(data) {
    return axiosInstance.post('/auth/login', data)
  },
  register(data) {
    return axiosInstance.post('/auth/register', data)
  },
  getCurrentUser() {
    return axiosInstance.get('/auth/me')
  },
  logout() {
    return axiosInstance.post('/auth/logout')
  },
  getProfile() {
    return axiosInstance.get('/auth/profile')
  },
  updateProfile(data) {
    return axiosInstance.put('/auth/profile', data)
  },
  changePassword(data) {
    return axiosInstance.put('/auth/password', data)
  }
}
