import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

function WhatsAppButton() {
  const handleClick = () => {
    // Replace with actual WhatsApp number
    const phoneNumber = '234XXXXXXXXXX' // Update with real number
    const message = encodeURIComponent('Hello! I\'m interested in KORA AIDEN.')
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')
  }

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-8 right-8 z-50 bg-neon-green text-primary-black rounded-full p-4 shadow-lg hover:shadow-xl hover:shadow-neon-green/50 transition-all"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        boxShadow: [
          '0 0 0 0 rgba(127, 255, 0, 0.7)',
          '0 0 0 10px rgba(127, 255, 0, 0)',
          '0 0 0 0 rgba(127, 255, 0, 0)',
        ],
      }}
      transition={{
        boxShadow: {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={28} />
    </motion.button>
  )
}

export default WhatsAppButton

