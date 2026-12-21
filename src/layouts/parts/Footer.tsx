import { Phone, MessageCircle, Facebook } from 'lucide-react';
import { WHATSAPP_URL, FACEBOOK_PAGE_URL } from '@/config/site-links';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <img
              src="/akbar-logo-light.svg"
              alt="Akbar Insurance Broker"
              className="block h-auto max-h-12 w-auto max-w-[180px] object-contain"
            />
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Thank you for visiting Akbar - Insurance Broker. We're here to protect what matters most to you.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide mb-4" style={{ color: 'hsl(var(--accent))' }}>
              Quick Links
            </h3>
            <nav aria-label="Footer links" className="flex flex-col gap-2">
              <a href="#services" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Our Services
              </a>
              <a href="/contact" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Get a Quote
              </a>
              <a href="/contact" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Contact Us
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide mb-4" style={{ color: 'hsl(var(--accent))' }}>
              Get in Touch
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="tel:4377716815"
                className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                <Phone className="h-4 w-4 flex-shrink-0" style={{ color: 'hsl(var(--accent))' }} />
                <span>437-771-6815</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                <MessageCircle className="h-4 w-4 flex-shrink-0" style={{ color: 'hsl(var(--accent))' }} />
                <span>WhatsApp: 437-771-6815</span>
              </a>
              {FACEBOOK_PAGE_URL && (
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <Facebook className="h-4 w-4 flex-shrink-0" style={{ color: 'hsl(var(--accent))' }} />
                  <span>Find us on Facebook</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Akbar Insurance Broker. All rights reserved.
          <br />
          Akbar Naveed, Licensed Insurance Broker · Komodo Insurance, a Division of Oracle RMS
        </div>
      </div>
    </footer>
  );
}
