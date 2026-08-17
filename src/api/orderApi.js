import axiosInstance from './axiosInstance'

export const orderApi = {
  getOrders(params) {
    return axiosInstance.get('/orders', { params })
  },
  getOrder(id) {
    return axiosInstance.get(`/orders/${id}`)
  }
}
