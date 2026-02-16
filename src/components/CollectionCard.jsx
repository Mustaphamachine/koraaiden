import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from './Button'

function CollectionCard({ collection, index = 0, reverse = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="group relative overflow-hidden rounded-lg aspect-[16/9] border border-dark-gray hover:border-neon-green transition-all duration-300"
    >
      <img
        src={collection.image || `/images/image-${index + 1}.jpeg`}
        alt={collection.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
        onError={(e) => {
          console.error('Image load error:', e.target.src)
          e.target.src = '/images/image-1.jpeg' // Fallback image
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-black via-primary-black/50 to-transparent" />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 + 0.1 }}
          className="text-4xl lg:text-5xl font-heading font-bold text-pure-white mb-2"
        >
          {collection.title}
        </motion.h2>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 + 0.2 }}
          className="text-light-gray text-lg mb-6"
        >
          {collection.subtitle}
        </motion.p>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 + 0.3 }}
        >
          <Link to={collection.link}>
            <Button variant="primary">
              {collection.buttonText}
            </Button>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default CollectionCard

