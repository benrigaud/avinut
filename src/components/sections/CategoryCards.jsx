import { useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { asset } from '../../lib/asset'
import './CategoryCards.css'

const categories = [
  {
    id: 1,
    name: 'Bird Foods',
    description:
      'Finally a clean, organic food you can feel good about feeding every day.',
    icon: asset('/images/icons/icon-bird.svg'),
  },
  {
    id: 2,
    name: 'Fish Foods',
    description:
      'Your fish are thriving thanks to this nutritious and balanced diet.',
    icon: asset('/images/icons/icon-fish.svg'),
  },
  {
    id: 3,
    name: 'Cat Foods',
    description: 'A nutritious blend that keeps your cat purring with delight.',
    icon: asset('/images/icons/icon-cat.svg'),
  },
  {
    id: 4,
    name: 'Small Animal Foods',
    description:
      'A perfect blend of flavors that keeps your little friends happy and healthy.',
    icon: asset('/images/icons/icon-small.svg'),
  },
]

function CategoryCards() {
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
    const card = el.querySelector('.category-card')
    const amount = card ? card.offsetWidth + 16 : el.clientWidth
    el.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section ref={ref} className={`categories${inView ? ' is-visible' : ''}`}>
      <div className="categories__container">
        <div className="categories__grid" ref={trackRef} onScroll={updateEdges}>
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <div
                className="category-card__icon"
                style={{
                  maskImage: `url(${category.icon})`,
                  WebkitMaskImage: `url(${category.icon})`,
                }}
              />
              <p className="category-card__name">{category.name}</p>
              <p className="category-card__description">{category.description}</p>
            </div>
          ))}
        </div>

        <div className="categories__nav">
          <button
            type="button"
            className="categories__nav-btn"
            aria-label="Previous categories"
            disabled={atStart}
            onClick={() => scrollByCard(-1)}
          >
            <span
              className="categories__nav-icon categories__nav-icon--prev"
              style={{
                maskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
                WebkitMaskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
              }}
            />
          </button>
          <button
            type="button"
            className="categories__nav-btn"
            aria-label="Next categories"
            disabled={atEnd}
            onClick={() => scrollByCard(1)}
          >
            <span
              className="categories__nav-icon"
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

export default CategoryCards
