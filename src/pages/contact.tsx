import { useState, type FormEvent } from 'react';
import { WHATSAPP_URL } from '@/config/site-links';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import StaticMap from '@/components/StaticMap';
import { contact } from 'virtual:content';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'New contact form submission' }],
            data: {
              __gd_contact_form_title: 'Contact Page',
              'Phone Number': phone,
            },
          },
          user: { email, name },
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact Akbar Insurance Broker — Concord, ON | 437-771-6815</title>
        <meta name="description" content="Contact Akbar Insurance Broker at 437-771-6815 or visit 100 Drumline Circle, Concord, ON. Get a free quote for auto, home, tenant, business, or commercial insurance." />
        <link rel="canonical" href="https://akbarinsurance.ca/contact" />
        <meta property="og:title" content="Contact Akbar Insurance Broker — Concord, ON | 437-771-6815" />
        <meta property="og:description" content="Contact Akbar Insurance Broker at 437-771-6815 or visit 100 Drumline Circle, Concord, ON. Get a free quote for auto, home, tenant, business, or commercial insurance." />
        <meta property="og:image" content="https://akbarinsurance.ca/og-image.png" />
        <meta property="og:url" content="https://akbarinsurance.ca/contact" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://akbarinsurance.ca/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          '@id': 'https://akbarinsurance.ca/contact#webpage',
          name: 'Contact Akbar Insurance Broker',
          url: 'https://akbarinsurance.ca/contact',
          isPartOf: { '@id': 'https://akbarinsurance.ca/#website' },
          about: { '@id': 'https://akbarinsurance.ca/#organization' },
        }).replace(/</g, '\u003c')}</script>
      </Helmet>

      <main>
        {/* ── Hero ── */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="flex flex-col items-center gap-4"
            >
              <h1 className="text-4xl md:text-5xl font-bold">
                {contact.hero.headline}
              </h1>
              <p className="text-lg text-primary-foreground/75 max-w-2xl leading-relaxed">
                {contact.hero.subheadline}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Yellow bar ── */}
        <div className="w-full h-3 bg-accent" />

        {/* ── Main content ── */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Left: contact details */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="flex flex-col gap-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-primary mb-6">
                  {contact.details.heading}
                </h2>
                <div className="flex flex-col gap-5">

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'hsl(var(--accent) / 0.15)' }}
                    >
                      <Phone className="h-5 w-5" style={{ color: 'hsl(var(--accent))' }} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">Phone</p>
                      <a
                        href="tel:4377716815"
                        className="text-lg font-semibold text-primary hover:underline"
                      >
                        {contact.details.phone}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'hsl(var(--accent) / 0.15)' }}
                    >
                      <MessageCircle className="h-5 w-5" style={{ color: 'hsl(var(--accent))' }} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">WhatsApp</p>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-semibold text-primary hover:underline"
                      >
                        {contact.details.phone}
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'hsl(var(--accent) / 0.15)' }}
                    >
                      <MapPin className="h-5 w-5" style={{ color: 'hsl(var(--accent))' }} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">Office Address</p>
                      <p className="text-base text-primary font-medium leading-snug">
                        {contact.details.address}
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'hsl(var(--accent) / 0.15)' }}
                    >
                      <Clock className="h-5 w-5" style={{ color: 'hsl(var(--accent))' }} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">Business Hours</p>
                      <p className="text-base text-primary font-medium">
                        {contact.details.hours}
                      </p>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {contact.details.responsePromise}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-border">
                <StaticMap location="100 Drumline Circle, Concord, ON" height={280} zoom={15} />
              </div>
            </motion.div>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' as const, delay: 0.1 }}
              className="bg-muted rounded-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-primary mb-2">
                {contact.form.heading}
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                {contact.form.subheading}
              </p>

              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: 'hsl(var(--accent) / 0.15)' }}
                  >
                    <Phone className="h-7 w-7" style={{ color: 'hsl(var(--accent))' }} />
                  </div>
                  <p className="text-primary font-semibold text-lg">
                    {contact.form.successMessage}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Honeypot */}
                  <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-name" className="text-sm font-medium text-foreground">
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cf-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-shadow text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-email" className="text-sm font-medium text-foreground">
                      Email Address <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="cf-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-shadow text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-phone" className="text-sm font-medium text-foreground">
                      Phone Number
                    </label>
                    <input
                      id="cf-phone"
                      name="phone"
                      type="tel"
                      placeholder="Your phone number"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-shadow text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-message" className="text-sm font-medium text-foreground">
                      Your Message
                    </label>
                    <textarea
                      id="cf-message"
                      name="message"
                      rows={5}
                      placeholder={contact.form.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-shadow text-sm resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="text-sm text-destructive">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3 rounded-lg font-semibold text-accent-foreground transition-colors disabled:opacity-60"
                    style={{ background: 'hsl(var(--accent))' }}
                  >
                    {status === 'sending' ? 'Sending…' : contact.form.submitLabel}
                  </button>
                </form>
              )}
            </motion.div>

          </div>
        </section>
      </main>
    </>
  );
}
