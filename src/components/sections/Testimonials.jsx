import { useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { asset } from '../../lib/asset'
import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    quote: 'Finally a clean, organic food I feel good about feeding every day.',
    author: 'Jane D.',
    rating: 5,
  },
  {
    id: 2,
    quote: 'My budgies have never been so energetic and healthy!',
    author: 'Sam R.',
    rating: 4,
  },
  {
    id: 3,
    quote: 'Great quality and fast shipping. My cockatiel loves it.',
    author: 'Alex P.',
    rating: 5,
  },
  {
    id: 4,
    quote: 'Noticeably shinier feathers within a few weeks of use.',
    author: 'Morgan T.',
    rating: 5,
  },
]

function Stars({ rating }) {
  return (
    <div className="testimonial-card__stars">
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`star${i < rating ? ' star--filled' : ''}`}
          style={{
            maskImage: `url(${asset('/images/icons/icon-star.svg')})`,
            WebkitMaskImage: `url(${asset('/images/icons/icon-star.svg')})`,
          }}
        />
      ))}
    </div>
  )
}

function Testimonials() {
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
    const card = el.querySelector('.testimonial-card')
    const amount = card ? card.offsetWidth + 24 : el.clientWidth
    el.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      className={`testimonials${inView ? ' is-visible' : ''}`}
    >
      <div className="testimonials__container">
        <h2>Testimonials</h2>

        <div
          className="testimonials__track"
          ref={trackRef}
          onScroll={updateEdges}
        >
          {testimonials.map((t) => (
            <blockquote key={t.id} className="testimonial-card">
              <Stars rating={t.rating} />
              <p>&ldquo;{t.quote}&rdquo;</p>
              <cite>{t.author}</cite>
            </blockquote>
          ))}
        </div>

        <div className="testimonials__nav">
          <button
            type="button"
            className="testimonials__nav-btn"
            aria-label="Previous testimonials"
            disabled={atStart}
            onClick={() => scrollByCard(-1)}
          >
            <span
              className="testimonials__nav-icon testimonials__nav-icon--prev"
              style={{
                maskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
                WebkitMaskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
              }}
            />
          </button>
          <button
            type="button"
            className="testimonials__nav-btn"
            aria-label="Next testimonials"
            disabled={atEnd}
            onClick={() => scrollByCard(1)}
          >
            <span
              className="testimonials__nav-icon"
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

export default Testimonials
