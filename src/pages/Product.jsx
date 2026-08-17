import Breadcrumbs from '../components/Breadcrumbs'
import ProductDetails from '../components/sections/ProductDetails'
import Testimonials from '../components/sections/Testimonials'
import BestSellers from '../components/sections/BestSellers'

function Product() {
  return (
    <main>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/', icon: true },
          { label: 'Shop' },
          { label: 'Bird Food' },
          { label: 'Daily Vitality' },
        ]}
      />
      <ProductDetails />
      <Testimonials />
      <BestSellers />
    </main>
  )
}

export default Product
