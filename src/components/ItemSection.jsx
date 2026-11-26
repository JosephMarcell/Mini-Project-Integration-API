import ItemCard from './ItemCard.jsx'

function ItemSection({
  id,
  title,
  items = [],
  loading,
  error,
  className = '',
}) {
  return (
    <section id={id} className={className}>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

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
              description={item.description}
              price={item.price}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ItemSection
