// ===================================================================
//  Lapisan API — semua komunikasi ke DummyJSON dikumpulkan di sini.
//  Dokumentasi: https://dummyjson.com/docs/products & /docs/auth
// ===================================================================

const BASE_URL = 'https://dummyjson.com';

// Helper: melakukan fetch dengan penanganan error yang seragam.
async function request(url, options) {
  let res;
  try {
    res = await fetch(url, options);
  } catch (e) {
    // Kegagalan jaringan (tidak ada internet, timeout, dsb.)
    throw new Error('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
  }

  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    data = null;
  }

  if (!res.ok) {
    const msg = (data && data.message) || `Terjadi kesalahan (kode ${res.status}).`;
    throw new Error(msg);
  }
  return data;
}

// Ambil daftar produk (dengan pagination).
export async function fetchProducts({ limit = 30, skip = 0 } = {}) {
  return request(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
}

// Cari produk berdasarkan kata kunci.
export async function searchProducts(query) {
  return request(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
}

// Ambil produk berdasarkan kategori.
export async function fetchProductsByCategory(slug) {
  return request(`${BASE_URL}/products/category/${encodeURIComponent(slug)}`);
}

// Ambil daftar kategori.
// DummyJSON bisa mengembalikan array string ATAU array objek {slug, name},
// jadi kita normalkan agar bentuknya selalu { slug, name }.
export async function fetchCategories() {
  const data = await request(`${BASE_URL}/products/categories`);
  if (!Array.isArray(data)) return [];
  return data.map((c) =>
    typeof c === 'string'
      ? { slug: c, name: prettify(c) }
      : { slug: c.slug, name: c.name || prettify(c.slug) }
  );
}

// Ambil detail satu produk.
export async function fetchProductById(id) {
  return request(`${BASE_URL}/products/${id}`);
}

// Simulasi login memakai endpoint auth DummyJSON.
// Akun demo: username "emilys", password "emilyspass".
export async function loginRequest({ username, password }) {
  return request(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
}

// Ubah "womens-watches" -> "Womens Watches"
function prettify(slug = '') {
  return String(slug)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase());
}
