import axiosInstance from './axiosInstance'

export const productApi = {
  // 後端回傳分頁物件：{ content, page, size, totalElements, totalPages }。
  getProducts(params = {}) {
    return axiosInstance.get('/products', { params })
  },
  getProductById(id) {
    return axiosInstance.get(`/products/${id}`)
  },
  getCategories() {
    return axiosInstance.get('/categories')
  }
}

