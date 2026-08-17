import Button from '../Button'
import { useInView } from '../../hooks/useInView'
import { asset } from '../../lib/asset'
import './Hero.css'

function Hero() {
  const [ref, inView] = useInView()

  return (
    <section ref={ref} className={`hero${inView ? ' is-visible' : ''}`}>
      <div className="hero__container">
        <div className="hero__content">
          <h1>
            Better food.
            <br />
            <span className="hero__highlight">Happier birds.</span>
            <br />
            A healthier planet.
          </h1>
          <p>
            Made with essential vitamins and minerals, Daily Vitality helps
            promote healthy feathers.
          </p>
          <div className="hero__actions">
            <Button variant="black">Shop Bird Food</Button>
            <Button variant="outline">About Us</Button>
          </div>
        </div>
        <div className="hero__media">
          <img src={asset('/images/hero.jpg')} alt="Avinut Daily Vitality bird supplement" />
        </div>
      </div>
    </section>
  )
}

export default Hero
