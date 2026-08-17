import axiosInstance from './axiosInstance'

export const cartApi = {
  // 加入項目時由後端建立或合併目前登入會員的購物車資料。
  addItem(productId, quantity) {
    return axiosInstance.post('/cart/items', { productId, quantity })
  },
  getCart() {
    return axiosInstance.get('/cart')
  },
  updateItem(itemId, quantity) {
    return axiosInstance.put(`/cart/items/${itemId}`, { quantity })
  },
  removeItem(itemId) {
    return axiosInstance.delete(`/cart/items/${itemId}`)
  }
}
