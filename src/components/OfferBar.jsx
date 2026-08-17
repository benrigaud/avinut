import './OfferBar.css'

function OfferBar() {
  return (
    <div className="offer-bar">
      <svg
        className="offer-bar__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M1 7h13v10H1z" />
        <path d="M14 10h4l4 3.5V17h-8z" />
        <circle cx="5.5" cy="19" r="1.75" />
        <circle cx="17.5" cy="19" r="1.75" />
      </svg>
      <p>
        <strong>Free Shipping</strong> on orders over $100
      </p>
    </div>
  )
}

export default OfferBar
