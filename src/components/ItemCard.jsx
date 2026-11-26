function ItemCard({
  image,
  alt,
  title,
  description,
  price,
}) {
  return (
    <div className="w-full max-w-[280px] md:max-w-none md:w-[176px] text-center md:text-left">
      <img
        src={image}
        alt={alt}
        width="176"
        height="176"
        className="w-full h-[176px] object-contain block"
      />
      <h3 className="font-semibold text-lg mt-2 mb-1 line-clamp-2">{title}</h3>
      <p className="text-sm line-clamp-4">{description}</p>
      {price && (
        <p className="font-semibold text-sm text-brand mt-1">${price}</p>
      )}
    </div>
  )
}

export default ItemCard
