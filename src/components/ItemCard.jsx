import { Link } from 'react-router-dom'

function ItemCard({
  image,
  alt,
  title,
  description,
  price,
  to,
  className = 'w-full max-w-[280px] md:max-w-none md:w-[176px] text-center md:text-left',
}) {
  const content = (
    <>
      {image && (
        <img
          src={image}
          alt={alt}
          width="176"
          height="176"
          className="w-full h-[176px] object-contain block"
        />
      )}
      <h3 className="font-semibold text-lg mt-2 mb-1 line-clamp-2 group-hover:underline">
        {title}
      </h3>
      {description && <p className="text-sm line-clamp-4">{description}</p>}
      {price !== undefined && price !== null && (
        <p className="font-semibold text-sm text-brand mt-1">${price}</p>
      )}
    </>
  )

  return (
    <div className={className}>
      {to ? (
        <Link to={to} className="block group">
          {content}
        </Link>
      ) : (
        content
      )}
    </div>
  )
}

export default ItemCard
