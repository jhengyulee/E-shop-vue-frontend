import axiosInstance from './axiosInstance'

export const addressApi = {
  getAddresses() {
    return axiosInstance.get('/addresses')
  },
  createAddress(data) {
    return axiosInstance.post('/addresses', data)
  },
  updateAddress(id, data) {
    return axiosInstance.put(`/addresses/${id}`, data)
  },
  deleteAddress(id) {
    return axiosInstance.delete(`/addresses/${id}`)
  }
}
