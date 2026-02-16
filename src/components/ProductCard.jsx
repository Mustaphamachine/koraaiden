import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Eye } from 'lucide-react'

function ProductCard({ product, index = 0, onClick }) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsWishlisted(!isWishlisted)
    // Add to wishlist logic here
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onClick={() => onClick?.(product)}
      className="group relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden bg-charcoal rounded-lg aspect-[3/4] border border-dark-gray group-hover:border-neon-green transition-all duration-300">
        <img
          src={product.image || `/images/image-${index + 1}.jpeg`}
          alt={product.name || 'Product'}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            console.error('Image load error:', e.target.src)
            e.target.src = '/images/image-1.jpeg' // Fallback image
          }}
        />
        
        {/* Overlay on Hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-primary-black/60 flex items-center justify-center"
        >
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            className="bg-neon-green text-primary-black px-6 py-3 rounded font-semibold flex items-center space-x-2 hover:bg-electric-lime transition-colors"
          >
            <Eye size={20} />
            <span>Quick View</span>
          </motion.button>
        </motion.div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-4 right-4 p-2 rounded-full bg-primary-black/50 backdrop-blur-sm text-pure-white hover:text-neon-green transition-colors z-10"
        >
          <Heart size={20} fill={isWishlisted ? '#7FFF00' : 'none'} />
        </button>
      </div>

      {/* Product Info */}
      <div className="mt-4">
        <h3 className="text-pure-white font-heading font-semibold text-lg group-hover:text-neon-green transition-colors">
          {product.name || `Product ${index + 1}`}
        </h3>
        {product.price && (
          <p className="text-neon-green font-bold text-xl mt-1">
            ₦{product.price.toLocaleString()}
          </p>
        )}
        {product.sizes && (
          <p className="text-light-gray text-sm mt-1">
            Sizes: {product.sizes.join(', ')}
          </p>
        )}
      </div>
    </motion.div>
  )
}

export default ProductCard