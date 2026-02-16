import { motion } from 'framer-motion'

const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  href, 
  className = '',
  type = 'button',
  disabled = false
}) => {
  const baseClasses = 'px-8 py-3 rounded font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neon-green disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-neon-green text-primary-black hover:bg-electric-lime hover:scale-105 hover:shadow-lg hover:shadow-neon-green/50',
    secondary: 'bg-transparent border-2 border-pure-white text-pure-white hover:bg-neon-green hover:text-primary-black hover:border-neon-green',
    outline: 'bg-transparent border-2 border-neon-green text-neon-green hover:bg-neon-green hover:text-primary-black',
    ghost: 'bg-transparent text-pure-white hover:text-neon-green hover:underline'
  }

  const buttonClasses = `${baseClasses} ${variants[variant]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        className={buttonClasses}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
    >
      {children}
    </motion.button>
  )
}

export default Button

