import { useState } from 'react'
import Button from '../Button'
import { useInView } from '../../hooks/useInView'
import { asset } from '../../lib/asset'
import './ProductDetails.css'

const images = [
  asset('/images/product/product-image-01.jpg'),
  asset('/images/product/product-image-02.jpg'),
  asset('/images/product/product-image-03.jpg'),
  asset('/images/product/product-image-04.jpg'),
]

const sizes = ['4 onz', '8 onz', '12 onz']
const frequencies = ['30 days', '60 days', '90 days']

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

function ProductDetails() {
  const [ref, inView] = useInView()
  const [activeImage, setActiveImage] = useState(0)
  const [size, setSize] = useState(sizes[0])
  const [purchaseType, setPurchaseType] = useState('one-time')
  const [frequency, setFrequency] = useState(frequencies[0])
  const [quantity, setQuantity] = useState(2)

  return (
    <section
      ref={ref}
      className={`product-details${inView ? ' is-visible' : ''}`}
    >
      <div className="product-details__container">
        <div className="product-details__info">
          <span className="product-details__badge">Best Seller</span>
          <h1>Daily Vitality</h1>

          <div className="product-details__price">
            <span className="product-details__price-current">$14.99</span>
            <span className="product-details__price-original">$18.99</span>
          </div>

          <p className="product-details__sku">SKU: 934JG9434</p>

          <div className="product-details__rating">
            <span
              className="product-details__rating-star"
              style={{
                maskImage: `url(${asset('/images/icons/icon-star.svg')})`,
                WebkitMaskImage: `url(${asset('/images/icons/icon-star.svg')})`,
              }}
            />
            <span className="product-details__rating-value">4.5 Rating</span>
            <span className="product-details__rating-reviews">(45 reviews)</span>
          </div>

          <p className="product-details__description">
            Made with essential vitamins and minerals, Daily Vitality helps
            promote healthy feathers, strong immunity, and daily vitality for
            birds of all sizes. Suitable for everyday use as part of a
            balanced diet.
          </p>

          <div className="product-details__sizes">
            <p className="product-details__label">Size</p>
            <div className="product-details__size-options">
              {sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`product-details__size-btn${s === size ? ' is-active' : ''}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="product-details__purchase-options">
            <label className="product-details__purchase-option">
              <span className="product-details__purchase-option-left">
                <input
                  type="radio"
                  name="purchase-type"
                  checked={purchaseType === 'one-time'}
                  onChange={() => setPurchaseType('one-time')}
                />
                One-time purchase
              </span>
              <span>$14.99</span>
            </label>
            <label className="product-details__purchase-option">
              <span className="product-details__purchase-option-left">
                <input
                  type="radio"
                  name="purchase-type"
                  checked={purchaseType === 'subscribe'}
                  onChange={() => setPurchaseType('subscribe')}
                />
                Subscribe &amp; Save 15%
              </span>
              <span>$12.74</span>
            </label>

            {purchaseType === 'subscribe' && (
              <div className="product-details__frequency">
                <p className="product-details__label">Deliver every</p>
                <div className="product-details__frequency-options">
                  {frequencies.map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={`product-details__frequency-btn${f === frequency ? ' is-active' : ''}`}
                      onClick={() => setFrequency(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="product-details__actions">
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <Button variant="blue">Add to Cart</Button>
          </div>

          <p className="product-details__shipping">
            <span
              className="product-details__shipping-icon"
              style={{
                maskImage: `url(${asset('/images/icons/icon-shipping.svg')})`,
                WebkitMaskImage: `url(${asset('/images/icons/icon-shipping.svg')})`,
              }}
            />
            <strong>Free Shipping</strong> on orders over $100
          </p>
        </div>

        <div className="product-details__gallery">
          <div className="product-details__main-image">
            <img src={images[activeImage]} alt="Daily Vitality" />
          </div>
          <div className="product-details__thumbnails">
            {images.map((image, i) => (
              <button
                key={image}
                type="button"
                className={`product-details__thumbnail${i === activeImage ? ' is-active' : ''}`}
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails
