import Hero from '../components/sections/Hero'
import CategoryCards from '../components/sections/CategoryCards'
import Testimonials from '../components/sections/Testimonials'
import BestSellers from '../components/sections/BestSellers'

function Home() {
  return (
    <main>
      <Hero />
      <CategoryCards />
      <Testimonials />
      <BestSellers />
    </main>
  )
}

export default Home
