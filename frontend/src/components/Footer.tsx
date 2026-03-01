import { Link } from '@tanstack/react-router';
import { Phone, MapPin, Clock, Heart } from 'lucide-react';
import { SiWhatsapp, SiInstagram, SiFacebook } from 'react-icons/si';

const PHONE_HREF = 'tel:+919876543210';
const WHATSAPP_HREF = 'https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20order%20from%20Flavour%20of%20Spices!';

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = typeof window !== 'undefined' ? encodeURIComponent(window.location.hostname) : 'flavour-of-spices';
  const caffeineUrl = `https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  return (
    <footer className="bg-surface border-t border-border mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="/assets/generated/fos-logo.dim_400x200.png"
              alt="Flavour of Spices"
              className="h-12 w-auto object-contain mb-3"
            />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Surathkal's favorite cafe for shakes, pizza & Chinese. Affordable, fresh, and family-friendly.
            </p>
            <div className="flex gap-3 mt-4">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-gold transition-colors">
                <SiWhatsapp size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-gold transition-colors">
                <SiInstagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-gold transition-colors">
                <SiFacebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-serif font-semibold mb-3 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'Menu', to: '/menu' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-muted-foreground hover:text-gold text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gold font-serif font-semibold mb-3 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
                <span>Surathkal, Mangaluru,<br />Karnataka 575014</span>
              </li>
              <li>
                <a href={PHONE_HREF} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors">
                  <Phone size={15} className="text-gold shrink-0" />
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock size={15} className="text-gold shrink-0" />
                11 AM – 11 PM (All Days)
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-gold font-serif font-semibold mb-3 text-sm uppercase tracking-wider">Order Now</h4>
            <p className="text-muted-foreground text-sm mb-4">Hungry? Reach out directly for the fastest service.</p>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-primary-foreground px-4 py-2 rounded text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <SiWhatsapp size={16} />
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} Flavour of Spices. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={12} className="text-gold fill-gold" /> using{' '}
            <a href={caffeineUrl} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
