import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import Button from '../components/Button'

function Collections() {
  const bespokeFeatures = [
    'Custom measurements',
    'Personalized design',
    'Premium fabric selection',
    'Multiple fittings'
  ]

  const readyToWearFeatures = [
    'Immediately available',
    'Signature designs',
    'Premium quality',
    'Size range: XS-XXL'
  ]

  const processSteps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'Discuss your vision, style preferences, and occasion'
    },
    {
      number: '02',
      title: 'Design',
      description: 'Create custom design sketches and select materials'
    },
    {
      number: '03',
      title: 'Creation',
      description: 'Master craftsmen bring your vision to life'
    },
    {
      number: '04',
      title: 'Delivery',
      description: 'Final fitting and delivery of your perfect piece'
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/images/xxxx/custombridal%20(7).mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-primary-black/60" />
        
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-4"
          >
            OUR <span className="text-neon-green">COLLECTIONS</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-light-gray"
          >
            Where Luxury Meets Individuality
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-light-gray"
          >
            <Link to="/" className="hover:text-neon-green">Home</Link>
            <span className="mx-2">/</span>
            <span>Collections</span>
          </motion.div>
        </div>
      </section>

      {/* Bespoke Collection */}
      <section className="bg-deep-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <img
                src="/images/image-42.jpeg"
                alt="Bespoke Collection"
                className="w-full h-[500px] object-cover rounded-lg"
                onError={(e) => {
                  console.error('Image load error:', e.target.src)
                  e.target.src = '/images/image-1.jpeg'
                }}
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold">
                BESPOKE <span className="text-neon-green">WEARS</span>
              </h2>
              <p className="text-light-gray text-lg leading-relaxed">
                Our bespoke service creates one-of-a-kind pieces tailored exclusively for you. 
                From initial consultation to final fitting, we craft garments that reflect your 
                unique style and personality.
              </p>
              
              <ul className="space-y-3">
                {bespokeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-neon-green flex items-center justify-center">
                      <Check size={16} className="text-primary-black" />
                    </div>
                    <span className="text-light-gray">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/bespoke">
                  <Button variant="primary">Explore Bespoke</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="secondary">Book Consultation</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ready to Wear */}
      <section className="bg-charcoal py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold">
                READY TO <span className="text-neon-green">WEAR</span>
              </h2>
              <p className="text-light-gray text-lg leading-relaxed">
                Bold, fierce, and ready to make a statement. Our ready-to-wear collection 
                features carefully curated pieces that embody the KORA AIDEN spirit.
              </p>
              
              <ul className="space-y-3">
                {readyToWearFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-neon-green flex items-center justify-center">
                      <Check size={16} className="text-primary-black" />
                    </div>
                    <span className="text-light-gray">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-4">
                <Link to="/ready-to-wear">
                  <Button variant="primary">Shop Ready to Wear</Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="/images/image-25.jpeg"
                alt="Ready to Wear"
                className="w-full h-[500px] object-cover rounded-lg"
                onError={(e) => {
                  console.error('Image load error:', e.target.src)
                  e.target.src = '/images/image-20.jpeg'
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-primary-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-16"
          >
            The Bespoke <span className="text-neon-green">Journey</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-heading font-bold text-neon-green/20 mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">{step.title}</h3>
                <p className="text-light-gray">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Collections

