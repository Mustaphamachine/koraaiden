import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Modal from './Modal'

function Lightbox({ images, currentIndex, isOpen, onClose, onNavigate }) {
  const [index, setIndex] = useState(currentIndex)

  useEffect(() => {
    setIndex(currentIndex)
  }, [currentIndex])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return
      if (e.key === 'ArrowLeft') handlePrevious()
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, index])

  const handlePrevious = () => {
    const newIndex = index > 0 ? index - 1 : images.length - 1
    setIndex(newIndex)
    if (onNavigate) onNavigate(newIndex)
  }

  const handleNext = () => {
    const newIndex = index < images.length - 1 ? index + 1 : 0
    setIndex(newIndex)
    if (onNavigate) onNavigate(newIndex)
  }

  if (!images || images.length === 0) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            src={images[index]?.src || images[index]}
            alt={images[index]?.alt || `Image ${index + 1}`}
            className="w-full h-auto max-h-[70vh] object-contain mx-auto"
            onError={(e) => {
              console.error('Lightbox image load error:', e.target.src)
              e.target.src = '/images/image-1.jpeg'
            }}
          />
        </AnimatePresence>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-primary-black/50 backdrop-blur-sm text-pure-white hover:text-neon-green p-3 rounded-full transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary-black/50 backdrop-blur-sm text-pure-white hover:text-neon-green p-3 rounded-full transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-primary-black/50 backdrop-blur-sm text-pure-white px-4 py-2 rounded-full text-sm">
            {index + 1} / {images.length}
          </div>
        )}

        {/* Caption */}
        {images[index]?.caption && (
          <p className="text-center text-light-gray mt-4">{images[index].caption}</p>
        )}
      </div>
    </Modal>
  )
}

export default Lightbox

