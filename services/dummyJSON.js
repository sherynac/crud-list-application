// services/productService.js
const BASE_URL = "https://dummyjson.com";
const PRODUCT_PER_PAGE = 10;

export const productService = {
    async getAll(limit = PRODUCT_PER_PAGE, skip = 0) {
        const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
      
        if (!res.ok) {
          throw new Error(`Failed to load products: ${res.status}`);
        }
      
        const data = await res.json();
        console.log(data);   // should now print { products: [...], total, skip, limit }
      
        return data;
      },

//   async getById(id) {
//     const res = await fetch(`${BASE_URL}/products/${id}`);
//     if (!res.ok) throw new Error(`Failed to load product: ${res.status}`);
//     return res.json();
//   },

//   async add(product) {
//     const res = await fetch(`${BASE_URL}/products/add`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(product),
//     });
//     if (!res.ok) throw new Error(`Failed to add product: ${res.status}`);
//     return res.json();
//   },

//   async update(id, changes) {
//     const res = await fetch(`${BASE_URL}/products/${id}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(changes),
//     });
//     if (!res.ok) throw new Error(`Failed to update product: ${res.status}`);
//     return res.json();
//   },

//   async remove(id) {
//     const res = await fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" });
//     if (!res.ok) throw new Error(`Failed to delete product: ${res.status}`);
//     return res.json();
//   },
};