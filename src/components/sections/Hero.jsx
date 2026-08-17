import Button from '../Button'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>Welcome to Avinut</h1>
        <p>Short intro copy about the brand goes here.</p>
        <div className="hero__actions">
          <Button variant="blue">Shop Now</Button>
          <Button variant="outline">Learn More</Button>
        </div>
      </div>
    </section>
  )
}

export default Hero
