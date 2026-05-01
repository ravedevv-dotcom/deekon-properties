import { Landmark, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-bg text-brand-text pt-20 pb-10 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Landmark className="w-8 h-8 text-brand-gold" />
              <span className="text-xl font-serif tracking-widest uppercase">Deekon<span className="text-brand-gold ml-2">Enterprises</span></span>
            </div>
            <p className="text-brand-text/60 text-sm leading-relaxed max-w-xs">
              Redefining luxury living through curated architectural masterpieces and unparalleled real estate advisory.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-gold transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-brand-gold transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-brand-gold transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold mb-8 text-brand-gold">Pages</h3>
            <ul className="space-y-4 text-sm text-brand-text/60">
              <li><Link to="/" className="hover:text-brand-text transition-colors">Home</Link></li>
              <li><Link to="/properties" className="hover:text-brand-text transition-colors">Properties</Link></li>
              <li><Link to="/about" className="hover:text-brand-text transition-colors">About us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-text transition-colors">Contact us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold mb-8 text-brand-gold">Legal</h3>
            <ul className="space-y-4 text-sm text-brand-text/60">
              <li><a href="#" className="hover:text-brand-text transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-text transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-text transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold mb-8 text-brand-gold">Contact</h3>
            <ul className="space-y-4 text-sm text-brand-text/60">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold" />
                <span>+1 (555) 888-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold" />
                <span>concierge@deekon.com.ng</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand-gold" />
                <span>742 Evergreen Terrace, Beverly Hills, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-border pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-brand-text/30">
          <p>© 2026 DEEKON ENTERPRISES NIGERIA LIMITED. All rights reserved.</p>
          <p>Designed with excellence.</p>
        </div>
      </div>
    </footer>
  );
}
