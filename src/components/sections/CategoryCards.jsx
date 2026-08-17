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

  return (
    <section ref={ref} className={`categories${inView ? ' is-visible' : ''}`}>
      <div className="categories__container">
        <div className="categories__grid">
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
      </div>
    </section>
  )
}

export default CategoryCards
