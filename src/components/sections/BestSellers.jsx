import { useRef, useState } from 'react'
import Button from '../Button'
import { useInView } from '../../hooks/useInView'
import { asset } from '../../lib/asset'
import './BestSellers.css'

const products = [
  {
    id: 1,
    name: 'Daily Vitality',
    price: 14.99,
    originalPrice: 18.99,
    rating: 4.5,
    reviews: 45,
    image: asset('/images/product/product-image-01.jpg'),
  },
  {
    id: 2,
    name: 'Daily Vitality',
    price: 14.99,
    originalPrice: 18.99,
    rating: 4.5,
    reviews: 45,
    image: asset('/images/product/product-image-02.jpg'),
    badge: 'Best Seller',
  },
  {
    id: 3,
    name: 'Daily Vitality',
    price: 14.99,
    originalPrice: 18.99,
    rating: 4.5,
    reviews: 45,
    image: asset('/images/product/product-image-03.jpg'),
  },
  {
    id: 4,
    name: 'Daily Vitality',
    price: 14.99,
    originalPrice: 18.99,
    rating: 4.5,
    reviews: 45,
    image: asset('/images/product/product-image-04.jpg'),
  },
  {
    id: 5,
    name: 'Daily Vitality',
    price: 14.99,
    originalPrice: 18.99,
    rating: 4.5,
    reviews: 45,
    image: asset('/images/product/product-image-05.jpg'),
  },
]

function HeartIcon() {
  return (
    <svg
      className="product-card__wishlist-icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 20.5s-7.5-4.6-10-9.2C0.3 8 1.6 4.5 4.8 3.4c2.2-.8 4.6.1 6 2 1.4-1.9 3.8-2.8 6-2 3.2 1.1 4.5 4.6 2.8 7.9-2.5 4.6-10 9.2-10 9.2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function QuantityStepper({ value, onChange }) {
  return (
    <div className="quantity-stepper">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </button>
      <span>{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}

function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(2)

  return (
    <div className="product-card">
      <div className="product-card__media">
        <img src={product.image} alt={product.name} />
        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}
        <button
          type="button"
          className="product-card__wishlist"
          aria-label="Add to wishlist"
        >
          <HeartIcon />
        </button>
      </div>

      <p className="product-card__name">{product.name}</p>

      <div className="product-card__price">
        <span className="product-card__price-current">
          ${product.price.toFixed(2)}
        </span>
        <span className="product-card__price-original">
          ${product.originalPrice.toFixed(2)}
        </span>
      </div>

      <div className="product-card__rating">
        <span
          className="product-card__rating-star"
          style={{
            maskImage: `url(${asset('/images/icons/icon-star.svg')})`,
            WebkitMaskImage: `url(${asset('/images/icons/icon-star.svg')})`,
          }}
        />
        <span className="product-card__rating-value">
          {product.rating} Rating
        </span>
        <span className="product-card__rating-reviews">
          ({product.reviews} reviews)
        </span>
      </div>

      <div className="product-card__actions">
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <Button variant="blue" className="product-card__add-btn" aria-label="Add to cart">
          <span
            className="product-card__add-icon"
            style={{
              maskImage: `url(${asset('/images/icons/icon-cart.svg')})`,
              WebkitMaskImage: `url(${asset('/images/icons/icon-cart.svg')})`,
            }}
          />
          <span className="product-card__add-label">Add to Cart</span>
        </Button>
      </div>
    </div>
  )
}

function BestSellers() {
  const [ref, inView] = useInView()
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const updateEdges = () => {
    const el = trackRef.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }

  const scrollByCard = (direction) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('.product-card')
    const amount = card ? card.offsetWidth + 20 : el.clientWidth
    el.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      className={`best-sellers${inView ? ' is-visible' : ''}`}
    >
      <div className="best-sellers__container">
        <h2>Best sellers</h2>

        <div
          className="best-sellers__track"
          ref={trackRef}
          onScroll={updateEdges}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="best-sellers__nav">
          <button
            type="button"
            className="best-sellers__nav-btn"
            aria-label="Previous products"
            disabled={atStart}
            onClick={() => scrollByCard(-1)}
          >
            <span
              className="best-sellers__nav-icon best-sellers__nav-icon--prev"
              style={{
                maskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
                WebkitMaskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
              }}
            />
          </button>
          <button
            type="button"
            className="best-sellers__nav-btn"
            aria-label="Next products"
            disabled={atEnd}
            onClick={() => scrollByCard(1)}
          >
            <span
              className="best-sellers__nav-icon"
              style={{
                maskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
                WebkitMaskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
              }}
            />
          </button>
        </div>
      </div>
    </section>
  )
}

export default BestSellers
