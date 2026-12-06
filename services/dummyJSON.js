// services/dummyJSON.js
const BASE_URL = "https://dummyjson.com";
const PRODUCT_PER_PAGE = 10;

let apiCache = null;                                   // all DummyJSON products
let state = { added: [], edits: {}, deleted: [] };
let nextLocalId = 1;

const sameId = (a, b) => String(a) === String(b);

async function callApi(path, options) {
  try {
    const res = await fetch(`${BASE_URL}${path}`, options);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

async function loadAll() {
  if (!apiCache) {
    const res = await fetch(`${BASE_URL}/products?limit=0`);
    if (!res.ok) throw new Error(`Failed to load products: ${res.status}`);
    apiCache = (await res.json()).products;
  }
  const fromApi = apiCache
    .filter((p) => !state.deleted.some((id) => sameId(id, p.id)))
    .map((p) => ({ ...p, ...state.edits[p.id] }));
  return [...state.added, ...fromApi];
}

export const productService = {
  async getAll(limit = PRODUCT_PER_PAGE, skip = 0) {
    const all = await loadAll();
    return { products: all.slice(skip, skip + limit), total: all.length, skip, limit };
  },

  async add(product) {
    await callApi("/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    // DummyJSON always answers with id 195, so make a unique id
    const created = { ...product, id: `local-${nextLocalId++}` };
    state.added.unshift(created);
    return created;
  },

  async update(id, changes) {
    const local = state.added.find((p) => sameId(p.id, id));
    if (local) {
      Object.assign(local, changes);            // not on DummyJSON, so no API call
    } else {
      await callApi(`/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      });
      state.edits[id] = { ...state.edits[id], ...changes };
    }
    return { id, ...changes };
  },

  async remove(id) {
    if (state.added.some((p) => sameId(p.id, id))) {
      state.added = state.added.filter((p) => !sameId(p.id, id));
    } else {
      await callApi(`/products/${id}`, { method: "DELETE" });
      state.deleted.push(id);
    }
    return { id, isDeleted: true };
  },
};