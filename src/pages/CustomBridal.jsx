import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from '../components/Button'

const XXXX_BASE = '/images/xxxx/'
const enc = (name) => XXXX_BASE + name.replace(/ /g, '%20')

const customBridalMedia = [
  { type: 'image', src: enc('custombridal (1).jpeg'), name: 'Signature Bridal 1' },
  { type: 'video', src: enc('custombridal (1).mp4'), name: 'Custom Bridal 1' },
  { type: 'image', src: enc('custombridal (2).jpeg'), name: 'Signature Bridal 2' },
  { type: 'video', src: enc('custombridal (2).mp4'), name: 'Custom Bridal 2' },
  { type: 'image', src: enc('custombridal (3).jpeg'), name: 'Signature Bridal 3' },
  { type: 'video', src: enc('custombridal (3).mp4'), name: 'Custom Bridal 3' },
  { type: 'image', src: enc('custombridal (4).jpeg'), name: 'Signature Bridal 4' },
  { type: 'video', src: enc('custombridal (4).mp4'), name: 'Custom Bridal 4' },
  { type: 'image', src: enc('custombridal (5).jpeg'), name: 'Signature Bridal 5' },
  { type: 'video', src: enc('custombridal (5).mp4'), name: 'Custom Bridal 5' },
  { type: 'image', src: enc('custombridal (6).jpeg'), name: 'Signature Bridal 6' },
  { type: 'video', src: enc('custombridal (6).mp4'), name: 'Custom Bridal 6' },
  { type: 'video', src: enc('custombridal (7).mp4'), name: 'Custom Bridal 7' },
  { type: 'video', src: enc('custombridal (8).mp4'), name: 'Custom Bridal 8' },
  { type: 'video', src: enc('custombridal (9).mp4'), name: 'Custom Bridal 9' },
  { type: 'video', src: enc('custombridal (10).mp4'), name: 'Custom Bridal 10' },
  { type: 'video', src: enc('custombridal (11).mp4'), name: 'Custom Bridal 11' }
]

const heroVideoSrc = enc('custombridal (1).mp4')

function CustomBridal() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-primary-black">
          <video
            src={heroVideoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          >
            <source src={heroVideoSrc} type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-primary-black/50" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-neon-green mb-4">Bespoke Craftsmanship</h2>
            <h1 className="text-5xl md:text-7xl font-heading font-bold uppercase mb-6">
              CUSTOM MADE & <span className="italic">BRIDALS</span>
            </h1>
            <p className="text-light-gray text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              Our custom-made and bridals service offers personalized fashion solutions tailored to your specific needs. From breathtaking wedding gowns to unique bespoke designs, we work closely with you to create garments that perfectly match your vision and style for your most memorable moments.
            </p>
            <Link to="/contact">
              <Button variant="primary" className="text-xs tracking-[0.3em] uppercase px-12 py-5">
                Inquire About Custom Wears
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section - ALL xxxx folder content */}
      <section className="bg-deep-black py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-xs tracking-[0.4em] uppercase text-neon-green mb-4">Our Work</h2>
            <h3 className="text-4xl md:text-6xl font-heading font-bold uppercase">SIGNATURE <span className="italic">Creations</span></h3>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {customBridalMedia.map((item, index) => (
              <motion.div
                key={`${item.type}-${index}-${item.src}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden bg-charcoal"
              >
                {item.type === 'video' ? (
                  <video
                    src={item.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  >
                    <source src={item.src} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={item.src}
                    alt={item.name || 'Custom Bridals Design'}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <p className="text-xs tracking-[0.2em] uppercase text-neon-green">{item.name || 'Custom Bridals'}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-charcoal py-24 px-4 border-y border-dark-gray/20">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-heading font-bold uppercase mb-12">THE <span className="italic">Process</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="text-neon-green text-5xl font-heading font-bold mb-4">01</div>
              <h4 className="text-sm tracking-[0.2em] uppercase font-bold mb-3">Consultation</h4>
              <p className="text-light-gray text-sm">Discuss your vision and requirements</p>
            </div>
            <div>
              <div className="text-neon-green text-5xl font-heading font-bold mb-4">02</div>
              <h4 className="text-sm tracking-[0.2em] uppercase font-bold mb-3">Design</h4>
              <p className="text-light-gray text-sm">We create your bespoke design</p>
            </div>
            <div>
              <div className="text-neon-green text-5xl font-heading font-bold mb-4">03</div>
              <h4 className="text-sm tracking-[0.2em] uppercase font-bold mb-3">Creation</h4>
              <p className="text-light-gray text-sm">Handcrafted to perfection</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-black py-32 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-10"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-bold uppercase tracking-tighter">
            START YOUR <span className="text-neon-green">CUSTOM</span> JOURNEY
          </h2>
          <p className="text-light-gray text-base max-w-2xl mx-auto">
            Contact us to discuss your custom wear requirements and discover how we can bring your fashion dreams to life.
          </p>
          <Link to="/contact">
            <Button variant="primary" className="text-xs tracking-[0.3em] uppercase px-12 py-5">
              Book Consultation
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  )
}

export default CustomBridal
