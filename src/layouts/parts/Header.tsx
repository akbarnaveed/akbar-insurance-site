import { useState } from 'react';
import { Link } from 'react-router';
import { Menu, X, Phone, MessageCircle, Facebook } from 'lucide-react';
import { WHATSAPP_URL, MESSENGER_URL } from '@/config/site-links';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      {/* Top contact bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-end gap-x-5 gap-y-1 text-sm">
          <a href="tel:+14377716815" className="flex items-center gap-1.5 font-semibold text-accent hover:underline">
            <Phone className="h-3.5 w-3.5" />
            437-771-6815
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-semibold text-accent hover:underline">
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
          {MESSENGER_URL && (
            <a href={MESSENGER_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-semibold text-accent hover:underline">
              <Facebook className="h-3.5 w-3.5" />
              Messenger
            </a>
          )}
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src="/akbar-logo.svg"
            alt="Akbar Insurance Broker"
            className="block h-auto max-h-12 w-auto max-w-full object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            About
          </Link>
          <Link to="/services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Services
          </Link>
          <Link to="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
          <a
            href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-md text-sm font-semibold bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
          >
            Get a Free Quote
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-white px-4 py-4 flex flex-col gap-4">
          <Link to="/" className="text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>
            Home
          </Link>
          <Link to="/about" className="text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>
            About
          </Link>
          <Link to="/services" className="text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>
            Services
          </Link>
          <Link to="/contact" className="text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>
            Contact
          </Link>
          <a
            href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-md text-sm font-semibold text-center bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Get a Free Quote
          </a>
        </div>
      )}
    </header>
  );
}
