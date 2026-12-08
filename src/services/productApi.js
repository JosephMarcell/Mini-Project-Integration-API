const BASE_URL = 'https://fakestoreapi.com'

export function getProductById(id) {
  return fetch(`${BASE_URL}/products/${id}`).then((res) => {
    if (!res.ok) throw new Error('Gagal mengambil detail produk')
    return res.json()
  })
}

export function getProductsByPage(page = 1, limit = 5, total = 20) {
  const fetchLimit = Math.min(page * limit, total)
  const params = new URLSearchParams({ limit: fetchLimit })

  return fetch(`${BASE_URL}/products?${params}`)
    .then((res) => {
      if (!res.ok) throw new Error('Gagal mengambil data produk')
      return res.json()
    })
    .then((data) => {
      const startIndex = (page - 1) * limit
      return data.slice(startIndex, startIndex + limit)
    })
}
