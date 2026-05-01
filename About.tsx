import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pb-32 space-y-32">
      {/* Header */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="input_file_4.png"
            alt="Agency Office"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-bg/70"></div>
        </div>
        <div className="relative z-10 text-center text-brand-text max-w-4xl px-4">
          <p className="text-xs uppercase tracking-[4px] mb-4 font-bold text-brand-gold">OUR STORY</p>
          <h1 className="text-5xl md:text-8xl font-serif font-light">Defining Modern <span className="text-brand-gold italic">Luxury.</span></h1>
        </div>
      </section>

      {/* Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-serif leading-tight font-light">Beyond Real Estate, <br /> An Art Form.</h2>
            <div className="space-y-6 text-brand-text/50 leading-relaxed text-lg">
              <p>
                Founded in 1998, Deekon Enterprises was born from a vision to elevate property acquisition into a transformative experience. We don't just sell square footage; we facilitate the discovery of architectural landmarks that reflect the legacy of their owners.
              </p>
              <p>
                Our approach is deeply rooted in the philosophy of curation. Like a gallery selects only the most significant works, we meticulously vet every listing to ensure it meets our rigorous standards of design, heritage, and atmosphere.
              </p>
            </div>
            <div className="flex gap-16 pt-12 border-t border-brand-border">
              <div className="text-center md:text-left">
                <p className="text-4xl font-serif text-brand-gold mb-1">4.8k+</p>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Properties Sold</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-4xl font-serif text-brand-gold mb-1">$2.1B</p>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-50">Total Volume</p>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 border border-brand-gold opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <img 
              src="input_file_8.png" 
              alt="Project Flyer" 
              className="w-full aspect-[4/5] object-cover relative z-10 rounded-sm"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 card-glass p-8 text-brand-gold rotate-3 hidden md:flex z-20">
              <p className="text-[11px] uppercase tracking-[2px] font-bold leading-tight">
                Voted Agency of the Year 2024
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-brand-bg py-32 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-24">
          <p className="text-xs uppercase tracking-[4px] mb-4 font-bold text-brand-gold">ADVISORS</p>
          <h2 className="text-4xl md:text-5xl font-serif font-light">Meet the Curators</h2>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[1, 2, 3, 4].map((i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="space-y-8"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-sm relative group grayscale hover:grayscale-0 transition-all duration-700 border border-brand-border">
                  <img 
                    src={`https://picsum.photos/seed/person${i}/800/1000`} 
                    alt="Team Member" 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-bg/20"></div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-serif mb-1">
                    {['Elena Rossi', 'Julian Thorne', 'Sienna Voss', 'Marcus Gray'][i-1]}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[2px] text-brand-gold font-bold">
                    {['Senior Advisor', 'Director of Sales', 'Client Liaison', 'Executive Partner'][i-1]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
