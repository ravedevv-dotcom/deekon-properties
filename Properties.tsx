import { motion } from 'motion/react';
import { BedDouble, Bath, Maximize, MapPin, Search } from 'lucide-react';
import { PROPERTIES } from './constants';
import React from 'react';

export default function Properties() {
  const [filter, setFilter] = React.useState('All');
  
  const types = ['All', 'Villa', 'Apartment', 'Penthouse', 'House'];
  
  const filteredProperties = filter === 'All' 
    ? PROPERTIES 
    : PROPERTIES.filter(p => p.type === filter);

  return (
    <div className="pb-32">
      {/* Header */}
      <section className="bg-brand-bg text-brand-text pt-40 pb-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-gold text-xs uppercase tracking-[4px] mb-4 font-bold">COLLECTION</p>
          <h1 className="text-5xl md:text-7xl font-serif max-w-3xl font-light">Architectural Legacy & Design</h1>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-20 z-40 bg-brand-bg/80 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          <div className="flex gap-8 overflow-x-auto no-scrollbar">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`text-[11px] uppercase tracking-widest font-bold whitespace-nowrap pb-1 border-b transition-all duration-300 ${
                  filter === type ? 'border-brand-gold text-brand-gold' : 'border-transparent text-brand-text/40 hover:text-brand-text'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-4 text-brand-text/40 border-l border-brand-border pl-8">
            <Search className="w-4 h-4" />
            <input 
              type="text" 
              placeholder="SEARCH BY LOCATION..." 
              className="bg-transparent border-none focus:ring-0 text-[10px] uppercase tracking-widest font-bold placeholder:text-brand-text/20"
            />
          </div>
        </div>
      </div>

      {/* Property Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
          {filteredProperties.map((property, idx) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="card-glass group overflow-hidden border-none rounded-sm"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1s] ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/80 via-transparent to-transparent opacity-60"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-gold text-brand-bg text-[9px] px-3 py-1 uppercase tracking-widest font-bold rounded-sm">
                    {property.type}
                  </span>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-brand-text/40">
                    <MapPin className="w-3 h-3" />
                    <span className="text-[9px] uppercase tracking-widest font-bold">{property.location}</span>
                  </div>
                  <h3 className="text-2xl font-serif tracking-tight">{property.title}</h3>
                </div>
                <div className="flex justify-between items-center text-brand-text/40 py-4 border-y border-brand-border">
                  <span className="text-[10px] uppercase tracking-[2px] font-bold">{property.beds} BD</span>
                  <span className="text-[10px] uppercase tracking-[2px] font-bold">{property.baths} BA</span>
                  <span className="text-[10px] uppercase tracking-[2px] font-bold">{property.sqft.toLocaleString()} SQFT</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <p className="text-xl font-serif text-brand-gold font-light">
                    ₦{(property.price / 1000000).toFixed(1)}M
                  </p>
                  <button className="text-[10px] uppercase tracking-widest font-black text-brand-gold underline underline-offset-4 decoration-current hover:text-brand-text transition-colors">
                    Full Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
