// services/productService.js
const BASE_URL = "https://dummyjson.com";

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export const productService = {
  getAll(limit = 10, skip = 0) {
    return request(`/products?limit=${limit}&skip=${skip}`);
  },
  getById(id) {
    return request(`/products/${id}`);
  },
  search(query) {
    return request(`/products/search?q=${encodeURIComponent(query)}`);
  },
  getCategories() {
    return request("/products/categories");
  },
  getByCategory(category) {
    return request(`/products/category/${encodeURIComponent(category)}`);
  },
};