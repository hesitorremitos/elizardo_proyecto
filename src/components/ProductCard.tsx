import './ProductCard.css'

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  category: string
  onAddToCart?: () => void
}

export default function ProductCard({
  name,
  price,
  image,
  category,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={image} alt={name} />
        <span className="product-category">{category}</span>
      </div>
      <div className="product-info">
        <h3>{name}</h3>
        <p className="product-price">Br. {price.toLocaleString()}</p>
        <button className="btn-primary btn-buy" onClick={onAddToCart}>
          Comprar
        </button>
      </div>
    </div>
  )
}
