import { useEffect, useState } from 'react'
import FeaturedProduct from '../components/FeaturedProduct.jsx'
import Hero from '../components/Hero.jsx'
import ItemSection from '../components/ItemSection.jsx'
import {
  categories,
  featuredProduct,
  trending,
} from '../data/marketplace.js'

import { getProducts } from '../services/productApi.js'

function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProducts(5)
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="max-w-[960px] mx-auto px-8 md:px-0">
      <Hero
        title="Find the Digital Products You Need"
        description="E-books, templates, source code, UI kits, and presets in one place."
        image="/assets/hero-img.jpg"
      />

      <ItemSection id="categories" title="Categories" items={categories} className="mb-12" />

      <FeaturedProduct id="featured-product" {...featuredProduct} />

      <ItemSection title="Trending" items={trending} className="mb-12" />

      <ItemSection
        id="all-products"
        title="All Products"
        items={products}
        loading={loading}
        error={error}
        className="mb-12"
      />
    </main>
  )
}

export default HomePage
