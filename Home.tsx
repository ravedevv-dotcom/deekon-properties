import { motion } from 'motion/react';
import { ArrowRight, BedDouble, Bath, Maximize, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROPERTIES } from './constants';

export default function Home() {
  const featuredProperties = PROPERTIES.filter(p => p.featured);

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920"
            alt="Luxury Home"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-bg/60"></div>
        </div>

        <div className="relative z-10 text-center text-brand-text max-w-4xl px-4 mt-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-brand-gold text-sm tracking-[4px] uppercase font-bold mb-6"
          >
            ESTABLISHED 1998
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-7xl md:text-[112px] font-serif mb-10 leading-[0.9] font-light"
          >
            Defining <br /> Modern <span className="text-brand-gold italic">Luxury.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-brand-text/50 text-lg mb-12 max-w-lg mx-auto leading-relaxed"
          >
            Discover unparalleled real estate opportunities in the world's most sought-after locations. Your journey to the perfect home begins here.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            <Link to="/properties" className="btn-outline px-12 py-4">Explore Collection</Link>
            <div className="flex gap-12 text-left pt-4 md:pt-0">
              <div>
                <div className="text-brand-gold text-2xl font-serif">4.8k+</div>
                <div className="text-[10px] opacity-50 tracking-widest uppercase">Properties Sold</div>
              </div>
              <div>
                <div className="text-brand-gold text-2xl font-serif">$2.1B</div>
                <div className="text-[10px] opacity-50 tracking-widest uppercase">Total Volume</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section with Glass Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="card-glass p-12 text-center group"
          >
            <h3 className="text-5xl font-serif mb-2 text-brand-gold group-hover:scale-105 transition-transform duration-500">$2.4B+</h3>
            <p className="text-[10px] uppercase tracking-widest text-brand-text/40">Portfolio Managed</p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5 }}
            className="card-glass p-12 text-center group"
          >
            <h3 className="text-5xl font-serif mb-2 text-brand-gold group-hover:scale-105 transition-transform duration-500">1.2k</h3>
            <p className="text-[10px] uppercase tracking-widest text-brand-text/40">Properties Sold</p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5 }}
            className="card-glass p-12 text-center group"
          >
            <h3 className="text-5xl font-serif mb-2 text-brand-gold group-hover:scale-105 transition-transform duration-500">25+</h3>
            <p className="text-[10px] uppercase tracking-widest text-brand-text/40">Years of Experience</p>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <p className="text-brand-gold text-xs uppercase tracking-[4px] font-bold mb-4">THE CURATED LIST</p>
            <h2 className="text-4xl md:text-5xl font-serif font-light">Featured Properties</h2>
          </div>
          <Link
            to="/properties"
            className="text-[11px] uppercase tracking-[2px] font-bold text-brand-gold border-b border-brand-gold/60 pb-1 hover:border-brand-gold transition-all"
          >
            VIEW ALL LISTINGS
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {featuredProperties.map((property, idx) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-[450px] overflow-hidden rounded-md card-glass border-none"
            >
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <span className="bg-brand-gold text-brand-bg text-[10px] px-3 py-1 uppercase tracking-widest font-black rounded-sm">
                  {idx === 0 ? 'EXCLUSIVE' : 'FOR SALE'}
                </span>
                <span className="bg-brand-bg/80 backdrop-blur-sm text-brand-text text-[9px] px-3 py-1 uppercase tracking-widest rounded-sm border border-brand-border">
                  {property.type}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 text-brand-gold/80 mb-2">
                  <MapPin className="w-3 h-3" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">{property.location}</span>
                </div>
                <h3 className="text-2xl font-serif mb-4">{property.title}</h3>
                
                <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <p className="text-xl font-serif text-brand-gold">
                    ₦{(property.price / 1000000).toFixed(1)}M
                  </p>
                  <div className="flex gap-4 text-[10px] uppercase font-bold text-brand-text/50">
                    <span>{property.beds} BD</span>
                    <span>{property.sqft.toLocaleString()} SQFT</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promo Section */}
      <section className="bg-brand-bg py-32 border-y border-brand-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="inline-block bg-brand-gold text-brand-bg text-[10px] px-4 py-1.5 uppercase tracking-[3px] font-black rounded-full">
                Limited Opportunity
              </div>
              <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] font-light">
                Discover <br /> <span className="text-brand-gold">Millennium</span> Estate.
              </h2>
              <p className="text-brand-text/50 text-lg leading-relaxed max-w-lg">
                Seize the chance to own a piece of architectural excellence at Life Camp, Abuja. Exclusive luxury units now selling at promotional prices.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="card-glass p-6 border-brand-gold/10">
                  <p className="text-brand-gold text-2xl font-serif">₦30M</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-40">Starting Price</p>
                </div>
                <div className="card-glass p-6 border-brand-gold/10">
                  <p className="text-brand-gold text-2xl font-serif">2026</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-40">Handover Year</p>
                </div>
              </div>
              <Link to="/contact" className="btn-outline px-12 py-5 inline-block text-center transition-all">
                Download Brochure
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 border border-brand-gold/20 rounded-md rotate-3 transition-transform hover:rotate-0"></div>
              <img 
                src="IMG-20260424-WA0030.jpg" 
                alt="Promo Flyer" 
                className="relative z-10 w-full h-auto rounded-md shadow-2xl border border-brand-border"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold text-brand-bg rounded-full flex items-center justify-center p-6 text-center rotate-12 z-20 hidden md:flex">
                <p className="text-xs uppercase tracking-widest font-black leading-tight">
                  Now Selling Fast!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action - Dark Immersive */}
      <section className="relative py-48 overflow-hidden">
        <div className="absolute inset-0 grayscale opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1600607687940-4e2a09695d51?auto=format&fit=crop&q=80&w=1920" 
            alt="Call to action bg" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="card-glass p-20 border-brand-gold/20"
          >
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-snug font-light">
              Ready to Discover Your Next <span className="text-brand-gold">Bespoke</span> Residence?
            </h2>
            <Link
              to="/contact"
              className="btn-outline px-12 py-5"
            >
              Speak with an Advisor
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
