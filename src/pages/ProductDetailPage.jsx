import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../services/productApi.js'

export function ProductDetailPage() {
  const { id } = useParams()
  const [state, setState] = useState({
    loadedId: null,
    product: null,
    error: null,
  })

  useEffect(() => {
    let cancelled = false

    getProductById(id)
      .then((data) => {
        if (!cancelled) {
          setState({ loadedId: id, product: data, error: null })
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setState({ loadedId: id, product: null, error: err.message })
        }
      })

    return () => {
      cancelled = true
    }
  }, [id])

  const loading = state.loadedId !== id
  const { product, error } = state

  return (
    <main className="max-w-[960px] mx-auto px-8 md:px-0 py-8">
      <a
        href='/'
        className="inline-block text-sm underline text-gray-600 hover:text-black mb-6"
      >
      Kembali ke All Products
      </a>

      {loading && <p className="text-sm text-gray-500">Loading...</p>}
      {!loading && error && <p className="text-sm text-red-600">{error}</p>}

      {!loading && !error && product && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-12">
          <div className="bg-white border border-gray-200 rounded-lg p-8 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="w-full max-h-[360px] object-contain"
            />
          </div>

          <div>
            {product.category && (
              <span className="inline-block text-xs uppercase tracking-wider bg-gray-100 text-gray-700  py-1 rounded mb-3">
               Category: {product.category}
              </span>
            )}
            <h1 className="text-2xl font-bold mb-3">{product.title}</h1>

            {product.rating && (
              <div className="text-sm text-gray-600 mb-3 space-y-1">
                <p>
                  Rating: <span className="font-semibold">{product.rating.rate}</span>
                </p>
                <p>
                  Jumlah ulasan:{' '}
                  <span className="font-semibold">{product.rating.count}</span>
                </p>
              </div>
            )}

            <p className="text-2xl font-bold text-brand mb-4">${product.price}</p>

            <button
              type="button"
              className="inline-block text-white rounded-full bg-brand font-medium py-2.5 px-6 text-sm hover:bg-brand-hover transition-colors mb-6"
            >
              Buy
            </button>

            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-2">
              Deskripsi
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              {product.description}
            </p>
          </div>
        </div>
      )}
    </main>
  )
}

export default ProductDetailPage
