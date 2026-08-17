import { BrowserRouter, Routes, Route } from 'react-router-dom'
import OfferBar from './components/OfferBar'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Product from './pages/Product'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <OfferBar />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
