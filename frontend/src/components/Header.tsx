import { useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { Phone, Menu, X } from 'lucide-react';

const PHONE = '+91 98765 43210';
const PHONE_HREF = 'tel:+919876543210';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src="/assets/generated/fos-logo.dim_400x200.png"
            alt="Flavour of Spices logo"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-gold ${
                currentPath === link.to ? 'text-gold border-b-2 border-gold pb-0.5' : 'text-foreground/80'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Phone + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={PHONE_HREF}
            className="hidden sm:flex items-center gap-1.5 text-gold text-sm font-semibold hover:text-gold-light transition-colors"
          >
            <Phone size={15} />
            <span>{PHONE}</span>
          </a>
          <button
            className="md:hidden p-2 text-foreground hover:text-gold transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-border px-4 py-4 flex flex-col gap-3 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`text-base font-medium py-2 border-b border-border/50 transition-colors hover:text-gold ${
                currentPath === link.to ? 'text-gold' : 'text-foreground/80'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-gold font-semibold mt-1"
          >
            <Phone size={16} />
            <span>{PHONE}</span>
          </a>
        </div>
      )}
    </header>
  );
}
