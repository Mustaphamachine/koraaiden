import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'
import Button from '../components/Button'
import ProductCard from '../components/ProductCard'
import Modal from '../components/Modal'

function ReadyToWear() {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('M')
  const [wishlist, setWishlist] = useState([])

  const filters = ['All', 'Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Accessories']
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  // Creative Fashion Terms for Naming
  const fashionTerms = [
    'Aura', 'Elysian', 'Vanguard', 'Heritage', 'Midnight', 'Solstice', 
    'Ethereal', 'Zenith', 'Velvet', 'Sculpted', 'Minimalist', 'Luxe',
    'Radiance', 'Urban', 'Serene', 'Infinite', 'Opulence', 'Iconic'
  ];

  // 1. INTEGRATING MOVED IMAGES (1-17 and 19)
  const movedFromBespoke = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19].map((num, index) => ({
    id: num,
    name: `KORA AIDEN ${fashionTerms[index % fashionTerms.length]} Edit`,
    image: `/images/image-${num}.jpeg`,
    category: filters[Math.floor(Math.random() * (filters.length - 1)) + 1],
    sizes: sizes,
    rating: (Math.random() * 1 + 4).toFixed(1),
    description: 'A masterclass in contemporary tailoring. This piece features precision lines and fluid movement designed for the modern muse.',
    material: 'Artisanal Blend',
    care: 'Professional Dry Clean'
  }))

  // 2. INTEGRATING EXISTING RTW IMAGES (20-47)
  const originalRTW = Array.from({ length: 28 }, (_, i) => ({
    id: i + 20,
    name: `KORA AIDEN ${fashionTerms[(i + 5) % fashionTerms.length]} Concept`,
    image: `/images/image-${i + 20}.jpeg`,
    category: filters[Math.floor(Math.random() * (filters.length - 1)) + 1],
    sizes: sizes.slice(0, Math.floor(Math.random() * 4) + 3),
    rating: (Math.random() * 1 + 4).toFixed(1),
    description: 'Bold aesthetics meet premium comfort. Part of our core RTW collection, engineered for lasting impact and timeless elegance.',
    material: 'Luxury Technical Fabric',
    care: 'Professional Dry Clean'
  })).filter(p => ![26, 36, 42, 43, 44, 47].includes(p.id)) 

  // COMBINE ALL
  const products = [...movedFromBespoke, ...originalRTW]

  const filteredProducts = selectedFilter === 'All'
    ? products
    : products.filter(p => p.category === selectedFilter)

  const toggleWishlist = (productId) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    )
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover grayscale-[30%]">
          <source src="/videos/video-2.mp4" type="video/mp4" />
          <source src="/videos/video-1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-primary-black/70" />
        <div className="relative z-10 text-center px-4">
          <motion.h1 initial={{ opacity: 0, letterSpacing: "0.2em" }} animate={{ opacity: 1, letterSpacing: "0.05em" }} className="text-5xl md:text-7xl font-heading font-bold mb-4">
            THE <span className="text-neon-green">READY-TO-WEAR</span> SERIES
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-lg md:text-xl text-light-gray tracking-widest uppercase">
            Curated Excellence • Timeless Silhouette
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-deep-black py-16 px-4 border-b border-dark-gray">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-light-gray text-lg italic leading-relaxed">
            "Bridging the gap between high-fashion artistry and daily sophistication. 
            Each piece is a testament to the KORA AIDEN philosophy: Wearable Art."
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-primary-black py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4">
          {filters.map((filter) => (
            <button key={filter} onClick={() => setSelectedFilter(filter)} className={`px-6 py-2 rounded-none border text-xs tracking-widest uppercase transition-all ${selectedFilter === filter ? 'bg-neon-green border-neon-green text-primary-black' : 'border-dark-gray text-pure-white hover:border-neon-green'}`}>
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-primary-black py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={{...product, price: null}} 
                index={index} 
                onClick={() => setSelectedProduct(product)} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <Modal isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-4">
            <div className="overflow-hidden rounded-sm">
               <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="space-y-8">
              <div>
                <span className="text-neon-green text-xs tracking-[0.3em] uppercase">Limited Release</span>
                <h2 className="text-4xl font-heading font-bold mt-2 mb-4">{selectedProduct.name}</h2>
                <div className="h-[1px] w-20 bg-neon-green" />
              </div>

              <div className="text-light-gray leading-relaxed text-lg">
                <p>{selectedProduct.description}</p>
              </div>

              <div className="space-y-4">
                <label className="text-xs tracking-widest uppercase text-pure-white">Select Size</label>
                <div className="flex flex-wrap gap-3">
                  {sizes.map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)} className={`w-12 h-12 flex items-center justify-center border transition-all ${selectedSize === size ? 'bg-neon-green border-neon-green text-primary-black' : 'border-dark-gray text-pure-white'}`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Link to="/contact" className="block w-full">
                  <Button variant="primary" className="w-full py-5 tracking-[0.2em] uppercase text-sm">Request Private Viewing</Button>
                </Link>
                <button onClick={() => toggleWishlist(selectedProduct.id)} className="w-full py-4 flex items-center justify-center space-x-2 text-xs tracking-widest uppercase border border-dark-gray hover:border-neon-green transition-colors">
                  <Heart size={16} fill={wishlist.includes(selectedProduct.id) ? '#7FFF00' : 'none'} />
                  <span>{wishlist.includes(selectedProduct.id) ? 'Archived' : 'Archive to Wishlist'}</span>
                </button>
              </div>

              <div className="text-[10px] tracking-[0.2em] uppercase text-dark-gray space-y-2">
                <p>Composition: {selectedProduct.material}</p>
                <p>Care: {selectedProduct.care}</p>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default ReadyToWear