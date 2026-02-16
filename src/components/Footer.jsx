import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

function Footer() {
  const quickLinks = [
    { path: '/collections', label: 'Collections' },
    { path: '/bespoke', label: 'Bespoke Services' },
    { path: '/ready-to-wear', label: 'Ready to Wear' },
    { path: '/contact', label: 'Custom Wears' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Size Guide' },
  ]

  const customerCare = [
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
    { path: '#', label: 'Shipping & Returns' },
    { path: '#', label: 'Privacy Policy' },
    { path: '#', label: 'Terms & Conditions' },
  ]

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: MessageCircle, href: '#', label: 'WhatsApp' },
  ]

  const [email, setEmail] = useState('')

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter subscription
    alert('Thank you for subscribing!')
    setEmail('')
  }

  return (
    <footer className="bg-primary-black border-t border-dark-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <img src="/logo.png" alt="KORA AIDEN" className="h-12 w-auto mb-4" />
            <p className="text-neon-green font-heading text-lg font-bold">
              "With Aiden the Fiery one, you shine."
            </p>
            <p className="text-light-gray text-sm">
              Luxury fashion, custom crafted.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-pure-white font-heading font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-light-gray hover:text-neon-green transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-pure-white font-heading font-semibold mb-4">Customer Care</h3>
            <ul className="space-y-2">
              {customerCare.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-light-gray hover:text-neon-green transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-pure-white font-heading font-semibold mb-4">Connect</h3>
            <form onSubmit={handleNewsletterSubmit} className="mb-6">
              <p className="text-light-gray text-sm mb-3">Join the fiery community</p>
              <div className="flex space-x-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 bg-charcoal border border-dark-gray rounded px-4 py-2 text-pure-white placeholder-light-gray focus:outline-none focus:border-neon-green text-sm"
                  required
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-neon-green text-primary-black px-4 py-2 rounded font-semibold text-sm hover:bg-electric-lime transition-colors"
                >
                  Subscribe
                </motion.button>
              </div>
            </form>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pure-white hover:text-neon-green transition-colors"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark-gray mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-light-gray text-sm">
              © 2025 KORA AIDEN. All rights reserved.
            </p>
            <div className="flex space-x-4 text-light-gray text-sm">
              <span>Secure Payment</span>
              <span>•</span>
              <span>Worldwide Shipping</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

