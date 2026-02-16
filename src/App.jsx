import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { CartProvider } from './utils/cartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'

// Pages
import Home from './pages/Home'
import Collections from './pages/Collections'
import Bespoke from './pages/Bespoke'
import ReadyToWear from './pages/ReadyToWear'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'
import CustomBridal from './pages/CustomBridal'
import NotFound from './pages/NotFound'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/bespoke" element={<Bespoke />} />
            <Route path="/ready-to-wear" element={<ReadyToWear />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/custom-bridal" element={<CustomBridal />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
        <WhatsAppButton />
        <Footer />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App

