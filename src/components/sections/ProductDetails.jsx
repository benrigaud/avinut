import Button from '../Button'
import './ProductDetails.css'

function ProductDetails() {
  return (
    <section className="product-details">
      <div className="product-details__image" />
      <div className="product-details__info">
        <h1>Product Name</h1>
        <p className="product-details__price">$49</p>
        <p>Short product description goes here.</p>
        <div className="product-details__actions">
          <Button variant="green">Add to Cart</Button>
          <Button variant="outline">Details</Button>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails
