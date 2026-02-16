import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, Sparkles, Award, Palette } from 'lucide-react'
import Button from '../components/Button'

const portfolioGalleryItems = [
  { src: '/images/image-1.jpeg', name: 'Aura Edit' },
  { src: '/images/image-5.jpeg', name: 'Heritage Piece' },
  { src: '/images/image-8.jpeg', name: 'Evening Elegance' },
  { src: '/images/image-12.jpeg', name: 'Vanguard Concept' },
  { src: '/images/image-18.jpeg', name: 'Bespoke Signature' },
  { src: '/images/image-25.jpeg', name: 'Midnight Silhouette' },
  { src: '/images/image-26.jpeg', name: 'Refined Line' },
  { src: '/images/image-33.jpeg', name: 'Elysian Piece' },
  { src: '/images/image-36.jpeg', name: 'Atelier Creation' },
  { src: '/images/image-42.jpeg', name: 'Custom Design' }
]

const heroVideoSrc = '/images/xxxx/custombridal%20(4).mp4'

function Home() {

  const whyChoose = [
    {
      icon: Sparkles,
      title: 'Artisanal Excellence',
      description: 'Meticulously handcrafted pieces defined by precision and personal vision.'
    },
    {
      icon: Award,
      title: 'Noble Materials',
      description: 'The finest globally sourced fabrics selected for their texture and longevity.'
    },
    {
      icon: Palette,
      title: 'Signature Silhouette',
      description: 'Avant-garde designs that command attention and define modern elegance.'
    }
  ]

  const galleryImages = [
    { id: 1, image: '/images/image-1.jpeg', name: 'Aura Edit' },
    { id: 12, image: '/images/image-12.jpeg', name: 'Vanguard Concept' },
    { id: 25, image: '/images/image-25.jpeg', name: 'Midnight Silhouette' },
    { id: 33, image: '/images/image-33.jpeg', name: 'Elysian Piece' }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
        >
          <source src={heroVideoSrc} type="video/mp4" />
        </video>
        
        {/* Darkened Overlay to make white logo pop */}
        <div className="absolute inset-0 bg-primary-black/70" />
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="mb-8"
          >
            <img
              src="/logo.png"
              alt="KORA AIDEN"
              // Added drop shadow and removed 'invert' if your logo is already white.
              // If your logo is black and you want it white, add 'brightness-0 invert' back to className
              className="h-28 md:h-40 mx-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-xl md:text-3xl font-heading text-pure-white mb-12 uppercase"
          >
            "With Aiden the Fiery one, you shine."
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link to="/ready-to-wear">
              <Button variant="primary" className="text-xs tracking-[0.3em] uppercase px-10 py-5">
                Shop Now
              </Button>
            </Link>
            <Link to="/custom-bridal">
              <Button variant="outline" className="text-xs tracking-[0.3em] uppercase px-10 py-5">
                Book Now
              </Button>
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        >
          <ChevronDown className="text-neon-green/50" size={24} />
        </motion.div>
      </section>

      {/* Portfolio Gallery - Bridal & Bespoke Showcase */}
      <section className="bg-primary-black py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-neon-green mb-4">Signature Creations</h2>
            <h3 className="text-4xl md:text-6xl font-heading font-bold uppercase">BRIDALS & BESPOKE <span className="italic">Excellence</span></h3>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {portfolioGalleryItems.map((item, index) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative aspect-[3/4] overflow-hidden bg-charcoal"
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <p className="text-xs tracking-[0.2em] uppercase text-neon-green">{item.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hybrid View - Two Paths */}
      <section className="bg-deep-black py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-neon-green mb-4">Choose Your Path</h2>
            <h3 className="text-4xl md:text-6xl font-heading font-bold uppercase">YOUR <span className="italic">Journey</span></h3>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative h-[600px] overflow-hidden bg-charcoal cursor-pointer"
            >
              <Link to="/ready-to-wear" className="block w-full h-full">
                <img
                  src="/images/image-30.jpeg"
                  alt="Ready-to-Wear"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-black via-primary-black/50 to-transparent flex flex-col justify-end p-12">
                  <h3 className="text-3xl md:text-4xl font-heading font-bold uppercase mb-2">INSTANT STYLES</h3>
                  <p className="text-sm tracking-[0.2em] uppercase text-neon-green mb-8">Ready-to-Wear Collection</p>
                  <Button variant="primary" className="text-xs tracking-[0.3em] uppercase px-10 py-4 w-fit">
                    Shop Ready-to-Wear
                  </Button>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative h-[600px] overflow-hidden bg-charcoal cursor-pointer"
            >
              <Link to="/custom-bridal" className="block w-full h-full">
                <img
                  src="/images/image-18.jpeg"
                  alt="Custom Bridal"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-black via-primary-black/50 to-transparent flex flex-col justify-end p-12">
                  <h3 className="text-3xl md:text-4xl font-heading font-bold uppercase mb-2">CUSTOM DREAMS</h3>
                  <p className="text-sm tracking-[0.2em] uppercase text-neon-green mb-8">Bridals & Bespoke Atelier</p>
                  <Button variant="primary" className="text-xs tracking-[0.3em] uppercase px-10 py-4 w-fit">
                    Begin Your Journey
                  </Button>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-charcoal py-24 px-4 border-y border-dark-gray/20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {whyChoose.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 mb-8 transition-transform group-hover:scale-110">
                    <Icon className="text-neon-green" size={40} strokeWidth={1} />
                  </div>
                  <h3 className="text-sm tracking-[0.2em] uppercase font-bold mb-4">{item.title}</h3>
                  <p className="text-light-gray text-sm leading-relaxed max-w-xs mx-auto">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Latest Looks Section */}
      <section className="bg-primary-black py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-xs tracking-[0.3em] uppercase text-neon-green mb-2">Editorial</h2>
              <h3 className="text-4xl font-heading font-bold">LATEST <span className="italic uppercase text-white">Looks</span></h3>
            </div>
            <Link to="/gallery" className="text-[10px] tracking-[0.3em] uppercase border-b border-neon-green pb-1 text-neon-green hover:text-white hover:border-white transition-all">
              View All
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {galleryImages.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden bg-charcoal"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <p className="text-xs tracking-[0.2em] uppercase text-neon-green">{item.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-deep-black py-32 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-10"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-bold uppercase tracking-tighter">
            READY TO <span className="text-neon-green">SHINE?</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/custom-bridal">
              <Button variant="primary" className="text-xs tracking-[0.3em] uppercase px-12 py-5">
                Start Custom Commission
              </Button>
            </Link>
            <Link to="/ready-to-wear">
              <Button variant="outline" className="text-xs tracking-[0.3em] uppercase px-12 py-5">
                The RTW Series
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

export default Home