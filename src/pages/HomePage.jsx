import FeaturedProduct from '../components/FeaturedProduct.jsx'
import Hero from '../components/Hero.jsx'
import ItemSection from '../components/ItemSection.jsx'
import { featuredProduct, trending } from '../data/marketplace.js'
import { AllProducts } from './AllProducts.jsx'

function HomePage() {
  return (
    <main className="max-w-[960px] mx-auto px-8 md:px-0">
      <Hero
        title="Find the Digital Products You Need"
        description="E-books, templates, source code, UI kits, and presets in one place."
        image="/assets/hero-img.jpg"
      />

      <AllProducts />

      <FeaturedProduct id="featured-product" {...featuredProduct} />

      <ItemSection title="Trending" items={trending} className="mb-12" />
    </main>
  )
}

export default HomePage
