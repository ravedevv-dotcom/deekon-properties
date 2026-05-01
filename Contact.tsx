import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pb-32 underline-offset-4">
      {/* Header */}
      <section className="bg-brand-bg text-brand-text pt-40 pb-24 border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand-gold text-xs uppercase tracking-[4px] mb-4 font-bold">INQUIRE</p>
          <h1 className="text-5xl md:text-7xl font-serif max-w-3xl font-light">Let us guide your discovery.</h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Contact Info */}
          <div className="space-y-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-light">Contact Details</h2>
              <p className="text-brand-text/50 leading-relaxed text-lg font-light max-w-md">
                Our advisors are available for private consultations worldwide. Reach out to arrange a bespoke tour of our exclusive portfolio.
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex items-start gap-6 border-b border-brand-border pb-8">
                <div className="w-12 h-12 card-glass border-brand-gold/30 flex items-center justify-center rounded-sm shrink-0">
                  <Phone className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-text/30 mb-1">Phone</p>
                  <p className="text-2xl font-serif">+1 (555) 888-9999</p>
                </div>
              </div>

              <div className="flex items-start gap-6 border-b border-brand-border pb-8">
                <div className="w-12 h-12 card-glass border-brand-gold/30 flex items-center justify-center rounded-sm shrink-0">
                  <Mail className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-text/30 mb-1">Email</p>
                  <p className="text-2xl font-serif">concierge@deekon.com.ng</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 card-glass border-brand-gold/30 flex items-center justify-center rounded-sm shrink-0">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-brand-text/30 mb-1">Office</p>
                  <p className="text-2xl font-serif leading-snug">
                    742 Evergreen Terrace, <br /> Beverly Hills, CA 90210
                  </p>
                </div>
              </div>
            </div>

            {/* Social Rail */}
            <div className="pt-12 flex gap-8 text-[11px] uppercase tracking-[0.2em] font-bold">
              <a href="#" className="text-brand-gold hover:text-brand-text transition-colors">Instagram</a>
              <a href="#" className="text-brand-gold hover:text-brand-text transition-colors">LinkedIn</a>
              <a href="#" className="text-brand-gold hover:text-brand-text transition-colors">X (Twitter)</a>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-glass p-12 border-brand-gold/10"
          >
            <h3 className="text-3xl font-serif mb-12 font-light text-brand-gold">Send a Message</h3>
            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/30">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full border-b border-brand-border bg-transparent focus:border-brand-gold outline-none py-2 transition-colors placeholder:text-brand-text/10 text-brand-text" 
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/30">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full border-b border-brand-border bg-transparent focus:border-brand-gold outline-none py-2 transition-colors placeholder:text-brand-text/10 text-brand-text" 
                    placeholder="Email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/30">Inquiry Type</label>
                <select className="w-full border-b border-brand-border bg-transparent focus:border-brand-gold outline-none py-2 transition-colors appearance-none text-brand-text cursor-pointer">
                  <option className="bg-brand-bg">Buying</option>
                  <option className="bg-brand-bg">Selling</option>
                  <option className="bg-brand-bg">Investment Advisory</option>
                  <option className="bg-brand-bg">Media Inquiry</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/30">Message</label>
                <textarea 
                  rows={4} 
                  className="w-full border-b border-brand-border bg-transparent focus:border-brand-gold outline-none py-2 transition-colors resize-none placeholder:text-brand-text/10 text-brand-text" 
                  placeholder="How can we assist you?"
                ></textarea>
              </div>

              <button className="btn-outline w-full py-5 text-sm font-black flex items-center justify-center gap-3">
                Send Inquiry
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 overflow-hidden bg-brand-bg border border-brand-border aspect-[21/9] rounded-sm group">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600" 
          alt="Map Location" 
          className="w-full h-full object-cover grayscale opacity-30 contrast-125 group-hover:opacity-50 transition-opacity duration-1000"
          referrerPolicy="no-referrer"
        />
      </section>
    </div>
  );
}
