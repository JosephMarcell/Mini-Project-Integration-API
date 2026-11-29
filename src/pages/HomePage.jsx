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
import { AllProducts } from './AllProducts.jsx'

function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  return (
    <main className="max-w-[960px] mx-auto px-8 md:px-0">
      <Hero
        title="Find the Digital Products You Need"
        description="E-books, templates, source code, UI kits, and presets in one place."
        image="/assets/hero-img.jpg"
      />

      <AllProducts/>

      <FeaturedProduct id="featured-product" {...featuredProduct} />

      <ItemSection title="Trending" items={trending} className="mb-12" />


    </main>
  )
}

export default HomePage
