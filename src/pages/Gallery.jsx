import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play, Image as ImageIcon } from 'lucide-react'
import Lightbox from '../components/Lightbox'

const XXXX_BASE = '/images/xxxx/'
const enc = (name) => XXXX_BASE + name.replace(/ /g, '%20')

function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filters = ['All', 'Bespoke', 'Ready to Wear', 'Bridals', 'Videos']

  // Bespoke images (from Bespoke page)
  const bespokeIds = [18, 26, 36, 42, 43, 44, 47]
  
  // Featured images from Home page
  const homeImages = [1, 5, 8, 12, 18, 25, 26, 33, 36, 42]
  
  // Custom Bridals images and videos
  const customBridalImages = [
    { type: 'image', src: enc('custombridal (1).jpeg'), category: 'Bridals', name: 'Signature Bridal 1' },
    { type: 'image', src: enc('custombridal (2).jpeg'), category: 'Bridals', name: 'Signature Bridal 2' },
    { type: 'image', src: enc('custombridal (3).jpeg'), category: 'Bridals', name: 'Signature Bridal 3' },
    { type: 'image', src: enc('custombridal (4).jpeg'), category: 'Bridals', name: 'Signature Bridal 4' },
    { type: 'image', src: enc('custombridal (5).jpeg'), category: 'Bridals', name: 'Signature Bridal 5' },
    { type: 'image', src: enc('custombridal (6).jpeg'), category: 'Bridals', name: 'Signature Bridal 6' },
  ]

  const customBridalVideos = [
    { type: 'video', src: enc('custombridal (1).mp4'), category: 'Bridals', name: 'Custom Bridal 1' },
    { type: 'video', src: enc('custombridal (2).mp4'), category: 'Bridals', name: 'Custom Bridal 2' },
    { type: 'video', src: enc('custombridal (3).mp4'), category: 'Bridals', name: 'Custom Bridal 3' },
    { type: 'video', src: enc('custombridal (4).mp4'), category: 'Bridals', name: 'Custom Bridal 4' },
    { type: 'video', src: enc('custombridal (5).mp4'), category: 'Bridals', name: 'Custom Bridal 5' },
    { type: 'video', src: enc('custombridal (6).mp4'), category: 'Bridals', name: 'Custom Bridal 6' },
    { type: 'video', src: enc('custombridal (7).mp4'), category: 'Bridals', name: 'Custom Bridal 7' },
    { type: 'video', src: enc('custombridal (8).mp4'), category: 'Bridals', name: 'Custom Bridal 8' },
    { type: 'video', src: enc('custombridal (9).mp4'), category: 'Bridals', name: 'Custom Bridal 9' },
    { type: 'video', src: enc('custombridal (10).mp4'), category: 'Bridals', name: 'Custom Bridal 10' },
    { type: 'video', src: enc('custombridal (11).mp4'), category: 'Bridals', name: 'Custom Bridal 11' },
  ]

  // Hero videos from /videos folder
  const heroVideos = [
    { type: 'video', src: '/videos/video-1.mp4', category: 'Videos', name: 'Hero Video 1' },
    { type: 'video', src: '/videos/video-2.mp4', category: 'Videos', name: 'Hero Video 2' },
    { type: 'video', src: '/videos/video-5.mp4', category: 'Videos', name: 'Hero Video 5' },
    { type: 'video', src: '/videos/video-6.mp4', category: 'Videos', name: 'Hero Video 6' },
    { type: 'video', src: '/videos/video-7.mp4', category: 'Videos', name: 'Hero Video 7' },
    { type: 'video', src: '/videos/video-8.mp4', category: 'Videos', name: 'Hero Video 8' },
    { type: 'video', src: '/videos/video-9.mp4', category: 'Videos', name: 'Hero Video 9' },
    { type: 'video', src: '/videos/video-10.mp4', category: 'Videos', name: 'Hero Video 10' },
    { type: 'video', src: '/videos/video-11.mp4', category: 'Videos', name: 'Hero Video 11' },
  ]

  // All images from main collection
  const allMainImages = Array.from({ length: 47 }, (_, i) => {
    const id = i + 1
    const category = bespokeIds.includes(id) ? 'Bespoke' : 'Ready to Wear'
    return {
      type: 'image',
      id,
      src: `/images/image-${id}.jpeg`,
      category,
      name: `KORA AIDEN ${category} Piece ${id}`,
      // Vary sizes for creative layout
      size: homeImages.includes(id) ? 'large' : bespokeIds.includes(id) ? 'medium' : 'small'
    }
  })

  // Combine all media
  const allMedia = [
    ...allMainImages,
    ...customBridalImages,
    ...customBridalVideos,
    ...heroVideos
  ]

  // Shuffle for creative layout (mix images and videos)
  const shuffledMedia = [...allMedia].sort(() => Math.random() - 0.5)

  const filteredMedia = selectedFilter === 'All'
    ? shuffledMedia
    : shuffledMedia.filter(item => item.category === selectedFilter)

  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <video
          src={enc('custombridal (4).mp4')}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={enc('custombridal (4).mp4')} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-primary-black/70" />
        
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-4"
          >
            THE <span className="text-neon-green">ARCHIVE</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-light-gray uppercase tracking-widest"
          >
            A Visual Journey Through Craftsmanship
          </motion.p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-deep-black py-8 px-4 border-b border-dark-gray sticky top-20 z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-6">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`text-xs tracking-[0.2em] uppercase transition-all pb-2 border-b-2 ${
                  selectedFilter === filter
                    ? 'border-neon-green text-neon-green'
                    : 'border-transparent text-light-gray hover:text-pure-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Gallery Grid - Mixed Media Masonry */}
      <section className="bg-primary-black py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {filteredMedia.map((item, index) => {
              const isLarge = item.size === 'large' || (item.type === 'video' && index % 5 === 0)
              const aspectRatio = isLarge ? 'aspect-[4/5]' : 'aspect-[3/4]'
              
              return (
                <motion.div
                  key={`${item.type}-${item.id || item.src}-${index}`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03, type: 'spring', stiffness: 100 }}
                  onClick={() => openLightbox(index)}
                  className={`group relative mb-4 overflow-hidden cursor-pointer border border-dark-gray/30 hover:border-neon-green/70 transition-all duration-500 ${aspectRatio} ${isLarge ? 'col-span-1' : ''}`}
                >
                  {item.type === 'video' ? (
                    <>
                      <video
                        src={item.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-3 left-3 bg-neon-green/90 backdrop-blur-sm text-[8px] tracking-widest text-primary-black px-2 py-1 uppercase font-bold flex items-center gap-1">
                        <Play size={10} />
                        VIDEO
                      </div>
                    </>
                  ) : (
                    <>
                      <img
                        src={item.src}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-3 left-3 bg-primary-black/60 backdrop-blur-sm text-[8px] tracking-widest text-pure-white px-2 py-1 uppercase border border-white/20 flex items-center gap-1">
                        <ImageIcon size={10} />
                        IMAGE
                      </div>
                    </>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                    <span className="text-neon-green text-[10px] tracking-[0.3em] uppercase mb-2 font-bold">
                      {item.category}
                    </span>
                    <div className="h-[1px] w-12 bg-neon-green mb-4" />
                    <span className="text-pure-white text-xs tracking-widest uppercase text-center">
                      {item.name}
                    </span>
                    <div className="mt-4 text-neon-green text-[10px] tracking-[0.2em] uppercase">
                      {item.type === 'video' ? 'Click to Play' : 'Click to View'}
                    </div>
                  </div>

                  {/* Category Tag */}
                  <div className="absolute top-3 right-3 bg-primary-black/60 backdrop-blur-md text-[8px] tracking-widest text-pure-white px-2 py-1 uppercase border border-white/20">
                    {item.category}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-deep-black py-20 px-4 text-center border-t border-dark-gray">
        <div className="max-w-4xl mx-auto space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-tighter"
          >
            Witness the <span className="text-neon-green">Movement</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-light-gray tracking-wide max-w-xl mx-auto italic"
          >
            Daily updates on craftsmanship and atelier life.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            href="https://instagram.com/koraaiden"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-neon-green text-neon-green px-10 py-4 text-xs tracking-[0.3em] uppercase hover:bg-neon-green hover:text-primary-black transition-all"
          >
            Follow @koraaiden
          </motion.a>
        </div>
      </section>

      <Lightbox
        images={filteredMedia.map(item => item.src)}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(index) => setLightboxIndex(index)}
      />
    </div>
  )
}

export default Gallery
