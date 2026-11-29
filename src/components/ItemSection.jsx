import { Link } from 'react-router-dom'
import ItemCard from './ItemCard.jsx'

function ItemSection({
  id,
  title,
  items = [],
  loading,
  error,
  viewAllTo,
  className = '',
}) {
  return (
    <section id={id} className={className}>
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        {viewAllTo && (
          <p className="underline mb-4">
            <Link to={viewAllTo}>Lihat semua</Link>
          </p>
        )}
      </div>


      {loading && <p className="text-sm text-gray-500">Loading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {!loading && !error && (
        <div className="flex gap-5 flex-wrap justify-center md:justify-start">
          {items.map((item) => (
            <ItemCard
              key={item.id || item.title}
              image={item.image}
              alt={item.alt || item.title}
              title={item.title}
              price={item.price}
              to={item.id ? `/all-product/${item.id}` : undefined}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ItemSection
