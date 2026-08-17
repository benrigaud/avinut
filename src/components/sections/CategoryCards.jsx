import './CategoryCards.css'

const categories = [
  { id: 1, name: 'Category One' },
  { id: 2, name: 'Category Two' },
  { id: 3, name: 'Category Three' },
]

function CategoryCards() {
  return (
    <section className="categories">
      <h2>Shop by Category</h2>
      <div className="categories__grid">
        {categories.map((category) => (
          <div key={category.id} className="category-card">
            <div className="category-card__image" />
            <p>{category.name}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CategoryCards
