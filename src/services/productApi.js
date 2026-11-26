export function getProducts(limit = 5) {
  return fetch(`https://fakestoreapi.com/products?limit=${limit}`).then((res) => {
    if (!res.ok) throw new Error('Gagal mengambil data produk')
    return res.json()
  })
}
