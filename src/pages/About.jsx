import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Award, Users, Sparkles, Heart } from 'lucide-react'
import Button from '../components/Button'

function About() {
  const values = [
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'Uncompromising standards in every stitch, every detail, every piece.'
    },
    {
      icon: Users,
      title: 'Individuality',
      description: 'Celebrating your unique style and helping you express your true self.'
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Pushing boundaries with bold designs and cutting-edge techniques.'
    },
    {
      icon: Heart,
      title: 'Customer Experience',
      description: 'Personalized service that makes you feel valued and understood.'
    }
  ]

  const differentiators = [
    'Custom craftsmanship',
    'Premium materials',
    'Attention to detail',
    'Personalized service',
    'Timeless designs'
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src="/images/image-10.jpeg"
          alt="About KORA AIDEN"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            console.error('Image load error:', e.target.src)
            e.target.src = '/images/image-1.jpeg'
          }}
        />
        <div className="absolute inset-0 bg-primary-black/60" />
        
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-4"
          >
            ABOUT <span className="text-neon-green">KORA AIDEN</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-light-gray mb-4"
          >
            The Fiery Vision
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-light-gray"
          >
            <Link to="/" className="hover:text-neon-green">Home</Link>
            <span className="mx-2">/</span>
            <span>About</span>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-deep-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Section 1 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-heading font-bold">
                The <span className="text-neon-green">Beginning</span>
              </h2>
              <p className="text-light-gray text-lg leading-relaxed">
                KORA AIDEN was born from a vision to create fashion that doesn't just clothe the body, 
                but ignites the spirit. Founded on the principle that true style comes from within, 
                we craft pieces that allow you to shine with confidence and authenticity.
              </p>
              <p className="text-light-gray text-lg leading-relaxed">
                Our journey began with a simple belief: every individual deserves to feel extraordinary. 
                This philosophy drives every design, every stitch, and every interaction with our clients.
              </p>
            </div>
            <div>
              <img
                src="/images/image-15.jpeg"
                alt="The Beginning"
                className="w-full h-[400px] object-cover rounded-lg"
                onError={(e) => {
                  console.error('Image load error:', e.target.src)
                  e.target.src = '/images/image-1.jpeg'
                }}
              />
            </div>
          </motion.div>

          {/* Section 2 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div className="order-2 lg:order-1">
              <img
                src="/images/image-8.jpeg"
                alt="The Craft"
                className="w-full h-[400px] object-cover rounded-lg"
                onError={(e) => {
                  console.error('Image load error:', e.target.src)
                  e.target.src = '/images/image-2.jpeg'
                }}
              />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-4xl md:text-5xl font-heading font-bold">
                The <span className="text-neon-green">Craft</span>
              </h2>
              <p className="text-light-gray text-lg leading-relaxed">
                At KORA AIDEN, fashion is an art form. Our master craftsmen combine traditional 
                techniques with innovative approaches, ensuring each piece is a masterpiece of 
                design and construction.
              </p>
              <p className="text-light-gray text-lg leading-relaxed">
                We source the finest materials from around the world, working with trusted suppliers 
                who share our commitment to quality and sustainability. Every detail matters, from 
                the selection of fabric to the final finishing touches.
              </p>
            </div>
          </motion.div>

          {/* Section 3 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-heading font-bold">
                The <span className="text-neon-green">Vision</span>
              </h2>
              <p className="text-light-gray text-lg leading-relaxed">
                "With Aiden the Fiery one, you shine." This isn't just our slogan—it's our promise. 
                We believe that fashion should empower, inspire, and ignite the fire within you.
              </p>
              <p className="text-light-gray text-lg leading-relaxed">
                Our vision extends beyond creating beautiful garments. We're building a community of 
                individuals who aren't afraid to stand out, to be bold, and to express their unique 
                style. The "fiery" spirit represents passion, confidence, and the courage to be 
                authentically yourself.
              </p>
            </div>
            <div>
              <img
                src="/images/image-12.jpeg"
                alt="The Vision"
                className="w-full h-[400px] object-cover rounded-lg"
                onError={(e) => {
                  console.error('Image load error:', e.target.src)
                  e.target.src = '/images/image-3.jpeg'
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-charcoal py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-16"
          >
            What We <span className="text-neon-green">Stand For</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neon-green/10 mb-6">
                    <Icon className="text-neon-green" size={40} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-4">{value.title}</h3>
                  <p className="text-light-gray">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* The KORA AIDEN Difference */}
      <section className="bg-primary-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-16"
          >
            The KORA AIDEN <span className="text-neon-green">Difference</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-4 bg-charcoal p-6 rounded-lg border border-dark-gray"
              >
                <div className="w-2 h-2 rounded-full bg-neon-green flex-shrink-0" />
                <span className="text-light-gray text-lg">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="bg-deep-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-center mb-12"
          >
            Behind the <span className="text-neon-green">Scenes</span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <motion.img
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                src={`/images/image-${i + 35}.jpeg`}
                alt={`Behind the scenes ${i}`}
                className="w-full h-[250px] object-cover rounded-lg"
                onError={(e) => {
                  console.error('Image load error:', e.target.src)
                  e.target.src = '/images/image-20.jpeg'
                }}
              />
            ))}
          </div>

          <div className="text-center">
            <Link to="/gallery">
              <Button variant="outline">See More in Gallery</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-charcoal to-primary-black py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Become Part of the <span className="text-neon-green">Story</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="primary" className="text-lg px-8 py-4">
                Start Your Journey
              </Button>
            </Link>
            <Link to="/collections">
              <Button variant="secondary" className="text-lg px-8 py-4">
                Explore Collections
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

export default About

