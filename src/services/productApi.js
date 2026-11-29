const BASE_URL = 'https://fakestoreapi.com'

export function getProducts(limit) {
  const query = limit ? `?limit=${limit}` : ''

  return fetch(`${BASE_URL}/products${query}`).then((res) => {
    if (!res.ok) throw new Error('Gagal mengambil data produk')
    return res.json()
  })
}

export function getProductById(id) {
  return fetch(`${BASE_URL}/products/${id}`).then((res) => {
    if (!res.ok) throw new Error('Gagal mengambil detail produk')
    return res.json()
  })
}

export function getProductsByPage(page = 1, limit = 5, total = 20) {
  const startId = (page - 1) * limit + 1
  const endId = Math.min(startId + limit - 1, total)
  const ids = []

  for (let id = startId; id <= endId; id++) {
    ids.push(id)
  }

  return Promise.all(ids.map((id) => getProductById(id)))
}
