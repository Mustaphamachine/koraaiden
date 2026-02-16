import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react'
import Button from '../components/Button'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    contactMethod: 'email'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [openFAQ, setOpenFAQ] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        contactMethod: 'email'
      })
      
      setTimeout(() => setSubmitStatus(null), 5000)
    }, 1500)
  }

  const faqs = [
    {
      question: 'How long does bespoke take?',
      answer: 'The bespoke process typically takes 3-6 weeks from initial consultation to final delivery, depending on the complexity of the design and your availability for fittings.'
    },
    {
      question: 'What are your payment options?',
      answer: 'We accept bank transfers, credit/debit cards, and cash payments. For bespoke orders, we require a 50% deposit upon order confirmation, with the balance due upon completion.'
    },
    {
      question: 'Do you ship internationally?',
      answer: 'Yes, we offer worldwide shipping. Shipping costs and delivery times vary by location. Contact us for specific shipping quotes.'
    },
    {
      question: 'What\'s your return policy?',
      answer: 'Ready-to-wear items can be returned within 14 days of purchase, provided they are unworn, unwashed, and with tags attached. Bespoke items are final sale as they are custom-made.'
    },
    {
      question: 'How do I book a consultation?',
      answer: 'You can book a consultation by filling out the contact form, calling us directly, or messaging us on WhatsApp. We offer both in-person and virtual consultations.'
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-deep-black to-primary-black">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-4"
          >
            LET'S CREATE <span className="text-neon-green">TOGETHER</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-light-gray mb-4"
          >
            Get in touch for consultations, inquiries, or custom orders
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-light-gray"
          >
            <Link to="/" className="hover:text-neon-green">Home</Link>
            <span className="mx-2">/</span>
            <span>Contact</span>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="bg-deep-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-charcoal p-8 rounded-lg border border-dark-gray"
              >
                <h2 className="text-3xl font-heading font-bold mb-6">Send Us a Message</h2>
                
                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-neon-green/20 border border-neon-green rounded text-neon-green">
                    Thank you! We'll be in touch within 24 hours.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-pure-white font-semibold mb-2">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-deep-black border border-dark-gray rounded px-4 py-3 text-pure-white placeholder-light-gray focus:outline-none focus:border-neon-green"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-pure-white font-semibold mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-deep-black border border-dark-gray rounded px-4 py-3 text-pure-white placeholder-light-gray focus:outline-none focus:border-neon-green"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-pure-white font-semibold mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-deep-black border border-dark-gray rounded px-4 py-3 text-pure-white placeholder-light-gray focus:outline-none focus:border-neon-green"
                        placeholder="+234 XXX XXX XXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-pure-white font-semibold mb-2">Subject *</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full bg-deep-black border border-dark-gray rounded px-4 py-3 text-pure-white focus:outline-none focus:border-neon-green"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="bespoke">Bespoke Consultation</option>
                        <option value="ready-to-wear">Ready to Wear Order</option>
                        <option value="custom-wears">Custom Wears</option>
                        <option value="custom">Custom Design Request</option>
                        <option value="press">Press/Media</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-pure-white font-semibold mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full bg-deep-black border border-dark-gray rounded px-4 py-3 text-pure-white placeholder-light-gray focus:outline-none focus:border-neon-green resize-none"
                      placeholder="Tell us about your vision..."
                    />
                  </div>

                  <div>
                    <label className="block text-pure-white font-semibold mb-2">Preferred Contact Method</label>
                    <div className="flex space-x-6">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="contactMethod"
                          value="email"
                          checked={formData.contactMethod === 'email'}
                          onChange={handleChange}
                          className="text-neon-green"
                        />
                        <span className="text-light-gray">Email</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="contactMethod"
                          value="phone"
                          checked={formData.contactMethod === 'phone'}
                          onChange={handleChange}
                          className="text-neon-green"
                        />
                        <span className="text-light-gray">Phone</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="contactMethod"
                          value="whatsapp"
                          checked={formData.contactMethod === 'whatsapp'}
                          onChange={handleChange}
                          className="text-neon-green"
                        />
                        <span className="text-light-gray">WhatsApp</span>
                      </label>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full text-lg py-4"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </motion.div>
            </div>

            {/* Contact Information */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-charcoal p-8 rounded-lg border border-dark-gray space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-heading font-bold mb-6">Get in Touch</h3>
                  
                  <div className="space-y-6">
                    <a href="mailto:info@koraaiden.com" className="flex items-center space-x-4 text-light-gray hover:text-neon-green transition-colors">
                      <Mail className="text-neon-green" size={24} />
                      <span>info@koraaiden.com</span>
                    </a>
                    
                    <a href="tel:+234XXXXXXXXXX" className="flex items-center space-x-4 text-light-gray hover:text-neon-green transition-colors">
                      <Phone className="text-neon-green" size={24} />
                      <span>+234 XXX XXX XXXX</span>
                    </a>
                    
                    <a href="https://wa.me/234XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 text-light-gray hover:text-neon-green transition-colors">
                      <MessageCircle className="text-neon-green" size={24} />
                      <span>WhatsApp</span>
                    </a>
                    
                    <div className="flex items-start space-x-4">
                      <MapPin className="text-neon-green flex-shrink-0 mt-1" size={24} />
                      <span className="text-light-gray">Lagos, Nigeria</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-dark-gray">
                  <h4 className="font-semibold mb-4">Business Hours</h4>
                  <div className="space-y-2 text-light-gray text-sm">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>9AM - 6PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>10AM - 4PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-dark-gray">
                  <h4 className="font-semibold mb-4">Connect With Us</h4>
                  <div className="flex space-x-4">
                    {[
                      { icon: Instagram, href: '#' },
                      { icon: Facebook, href: '#' },
                      { icon: Twitter, href: '#' }
                    ].map((social, index) => {
                      const Icon = social.icon
                      return (
                        <a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 rounded-full border border-dark-gray flex items-center justify-center text-pure-white hover:text-neon-green hover:border-neon-green transition-colors"
                        >
                          <Icon size={20} />
                        </a>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-primary-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            Stay in the <span className="text-neon-green">Loop</span>
          </motion.h2>
          <p className="text-light-gray text-lg mb-8">
            Get exclusive updates, styling tips, and early access to new collections
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-charcoal border border-dark-gray rounded px-4 py-3 text-pure-white placeholder-light-gray focus:outline-none focus:border-neon-green"
            />
            <Button variant="primary">Subscribe</Button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-deep-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-12"
          >
            Frequently Asked <span className="text-neon-green">Questions</span>
          </motion.h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-charcoal border border-dark-gray rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-dark-gray transition-colors"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  {openFAQ === index ? (
                    <ChevronUp className="text-neon-green" size={24} />
                  ) : (
                    <ChevronDown className="text-light-gray" size={24} />
                  )}
                </button>
                {openFAQ === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 text-light-gray"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

