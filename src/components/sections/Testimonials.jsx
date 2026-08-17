import './Testimonials.css'

const testimonials = [
  { id: 1, quote: 'This product changed how I work every day.', author: 'Jane D.' },
  { id: 2, quote: 'Great quality and fast shipping.', author: 'Sam R.' },
]

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonials__grid">
        {testimonials.map((t) => (
          <blockquote key={t.id} className="testimonial-card">
            <p>&ldquo;{t.quote}&rdquo;</p>
            <cite>{t.author}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
