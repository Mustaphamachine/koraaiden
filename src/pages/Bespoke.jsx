import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'

function Bespoke() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  // galleryImages updated: Removes 1-17 and 19. Adds 42 and 44.
  const galleryImages = [
    // This now only includes image-18 from the original batch
    { id: 18, src: '/images/image-18.jpeg', alt: 'Bespoke piece 18' },
    
    // Your specific manual selections
    { id: 26, src: '/images/image-26.jpeg', alt: 'Bespoke piece 26' },
    { id: 36, src: '/images/image-36.jpeg', alt: 'Bespoke piece 36' },
    { id: 42, src: '/images/image-42.jpeg', alt: 'Bespoke piece 42' },
    { id: 43, src: '/images/image-43.jpeg', alt: 'Bespoke piece 43' },
    { id: 44, src: '/images/image-44.jpeg', alt: 'Bespoke piece 44' },
    { id: 47, src: '/images/image-47.jpeg', alt: 'Bespoke piece 47' },
  ]

  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <video
          src="/images/xxxx/custombridal%20(3).mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/images/xxxx/custombridal%20(3).mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-primary-black/60" />
        
        <div className="relative z-10 text-center px-4">
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-deep-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-light-gray text-lg leading-relaxed"
          >
            At KORA AIDEN, bespoke is not just a service—it's an art form. Every piece is meticulously 
            handcrafted to reflect your unique personality, from elegant bridals to custom tailored 
            garments, ensuring you shine with confidence and excellence.
          </motion.p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-primary-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-12"
          >
            Our <span className="text-neon-green">Bespoke Collection</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.02 }}
                onClick={() => openLightbox(index)}
                className="group relative overflow-hidden rounded-lg aspect-[3/4] cursor-pointer border border-dark-gray hover:border-neon-green transition-all"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary-black/0 group-hover:bg-primary-black/60 transition-all flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 text-neon-green font-semibold">
                    View Image
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & CTA */}
      <section className="bg-deep-black py-20 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready for Your <span className="text-neon-green">Custom Piece?</span>
          </h2>
          <p className="text-light-gray text-lg mb-8 max-w-2xl mx-auto">
            Pricing varies based on design complexity and materials. Book a consultation 
            for a detailed quote tailored to your vision.
          </p>
          <Link to="/contact">
            <Button variant="primary" className="text-lg px-8 py-4">
              Book Consultation
            </Button>
          </Link>
      </section>

      <Lightbox
        images={galleryImages.map(img => img.src)}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(index) => setLightboxIndex(index)}
      />
    </div>
  )
}

export default Bespoke