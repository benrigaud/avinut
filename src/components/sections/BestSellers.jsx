import Button from '../Button'
import './BestSellers.css'

const products = [
  { id: 1, name: 'Product One', price: '$29' },
  { id: 2, name: 'Product Two', price: '$39' },
  { id: 3, name: 'Product Three', price: '$49' },
]

function BestSellers() {
  return (
    <section className="best-sellers">
      <h2>Best Sellers</h2>
      <div className="best-sellers__grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-card__image" />
            <p className="product-card__name">{product.name}</p>
            <p className="product-card__price">{product.price}</p>
            <Button variant="green">Add to Cart</Button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default BestSellers
