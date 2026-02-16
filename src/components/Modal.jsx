import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

function Modal({ isOpen, onClose, children, title }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary-black/95 z-50 flex items-center justify-center p-4"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-deep-black border border-dark-gray rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto">
              {title && (
                <div className="flex items-center justify-between p-6 border-b border-dark-gray">
                  <h2 className="text-2xl font-heading font-bold text-pure-white">{title}</h2>
                  <button
                    onClick={onClose}
                    className="text-pure-white hover:text-neon-green transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
              )}
              {!title && (
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 z-10 text-pure-white hover:text-neon-green transition-colors bg-primary-black/50 backdrop-blur-sm p-2 rounded-full"
                >
                  <X size={24} />
                </button>
              )}
              <div className="p-6">
                {children}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Modal

