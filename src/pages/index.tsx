import { useState, type FormEvent } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Phone, MessageCircle, Shield, Car, Home, Key, Briefcase, CheckCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/config/site-links';
import { home } from 'virtual:content';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const serviceIcons = [Car, Home, Key, Shield, Briefcase];

export default function HomePage() {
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
      // Field mapping: only the message textarea goes in messages_attributes[0].body.
      // All other fields (dropdowns, radios, checkboxes) must be added to conversation.data as { "Label": value } pairs.
      const res = await fetch('/api/contact/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'New contact form submission' }],
            data: {
              __gd_contact_form_title: 'Get in Touch',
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
        <title>Akbar Insurance Broker — Independent Broker in Concord, ON</title>
        <meta name="description" content="Independent insurance broker in Concord, ON. We compare dozens of insurers to find the best auto, home, tenant, business &amp; commercial coverage. Free quotes — call 437-771-6815." />
        <link rel="canonical" href="https://akbarinsurance.ca" />
        <meta property="og:title" content="Akbar Insurance Broker — Independent Broker in Concord, ON" />
        <meta property="og:description" content="Independent insurance broker in Concord, ON. We compare dozens of insurers to find the best auto, home, tenant, business &amp; commercial coverage. Free quotes — call 437-771-6815." />
        <meta property="og:image" content="https://akbarinsurance.ca/og-image.png" />
        <meta property="og:url" content="https://akbarinsurance.ca" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://akbarinsurance.ca/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'InsuranceAgency',
        '@id': 'https://akbarinsurance.ca/#organization',
        name: 'Akbar Insurance Broker',
        url: 'https://akbarinsurance.ca',
        logo: 'https://akbarinsurance.ca/og-image.png',
        telephone: '+14377716815',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '100 Drumline Circle',
          addressLocality: 'Concord',
          addressRegion: 'ON',
          addressCountry: 'CA',
        },
        openingHours: 'Mo-Fr 09:00-18:00',
        areaServed: { '@type': 'State', name: 'Ontario' },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://akbarinsurance.ca/#website',
        url: 'https://akbarinsurance.ca',
        name: 'Akbar Insurance Broker',
        publisher: { '@id': 'https://akbarinsurance.ca/#organization' },
      },
      {
        '@type': 'WebPage',
        '@id': 'https://akbarinsurance.ca/#webpage',
        url: 'https://akbarinsurance.ca',
        name: 'Akbar Insurance Broker — Independent Insurance Broker in Concord, ON',
        isPartOf: { '@id': 'https://akbarinsurance.ca/#website' },
        about: { '@id': 'https://akbarinsurance.ca/#organization' },
      },
    ],
  }).replace(/</g, '\u003c')}</script>
      </Helmet>

      <main>
        {/* ── Hero ── */}
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' as const }}
              className="flex flex-col gap-6"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                {home.hero.headline}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {home.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="px-6 py-3 rounded-md font-semibold text-center bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
                >
                  {home.hero.ctaPrimary}
                </a>
                <a
                  href="tel:4377716815"
                  className="px-6 py-3 rounded-md font-semibold text-center border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>{home.hero.ctaSecondary}</span>
                </a>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' as const, delay: 0.15 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src="/airo-assets/images/pages/home/hero"
                alt="Happy family protected by Akbar Insurance"
                className="w-full h-80 md:h-[480px] object-cover"
                loading="eager"
                fetchPriority="high"
                width={600}
                height={480}
              />
            </motion.div>
          </div>
        </section>

        {/* ── Yellow accent bar ── */}
        <div className="w-full h-3 bg-accent" />

        {/* ── Contact bar ── */}
        <section className="bg-primary text-primary-foreground py-5">
          <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
            <p className="text-base font-medium">
              {home.contactBar.text}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="tel:4377716815"
                className="flex items-center gap-2 font-bold text-accent hover:underline text-lg"
              >
                <Phone className="h-5 w-5" />
                <span>{home.contactBar.phone}</span>
              </a>
              <span className="text-primary-foreground/40 hidden sm:inline">|</span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-bold text-accent hover:underline text-lg"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <section id="services" className="bg-muted py-20">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                {home.services.heading}
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                {home.services.subheading}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {home.services.items.map((item, i) => {
                const Icon = serviceIcons[i] ?? Shield;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
                    className="bg-white rounded-xl p-6 shadow-sm border-l-4 hover:shadow-md transition-shadow"
                    style={{ borderLeftColor: 'hsl(var(--accent))' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                      style={{ background: 'hsl(var(--accent) / 0.15)' }}
                    >
                      <Icon className="h-5 w-5" style={{ color: 'hsl(var(--accent))' }} />
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Why Us ── */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                {home.whyUs.heading}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {home.whyUs.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle className="h-6 w-6" style={{ color: 'hsl(var(--accent))' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact Form ── */}
        <section id="contact" className="bg-muted py-20">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              {/* Left: info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="flex flex-col gap-6"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-primary">
                  {home.contact.heading}
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {home.contact.subheading}
                </p>
                <div className="flex flex-col gap-4 mt-2">
                  <a
                    href="tel:4377716815"
                    className="flex items-center gap-3 group"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'hsl(var(--accent))' }}
                    >
                      <Phone className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Call us</p>
                      <p className="font-semibold text-primary group-hover:underline">
                        {home.contact.phone}
                      </p>
                    </div>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'hsl(var(--accent))' }}
                    >
                      <MessageCircle className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">WhatsApp</p>
                      <p className="font-semibold text-primary group-hover:underline">
                        {home.contact.phone}
                      </p>
                    </div>
                  </a>
                </div>
              </motion.div>

              {/* Right: form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' as const }}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                {status === 'success' ? (
                  <div className="text-center py-8 flex flex-col items-center gap-4">
                    <CheckCircle className="h-12 w-12" style={{ color: 'hsl(var(--accent))' }} />
                    <h3 className="text-xl font-bold text-primary">Thank you!</h3>
                    <p className="text-muted-foreground">We've received your message and will be in touch shortly.</p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-2 text-sm text-muted-foreground underline hover:text-primary"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Honeypot */}
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ position: 'absolute', left: '-9999px' }}
                      aria-hidden="true"
                    />

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-shadow text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email Address <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-shadow text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-sm font-medium text-foreground">
                        Phone Number <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="Your phone number"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-shadow text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-sm font-medium text-foreground">
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us what you need — which type of insurance you're looking for, any questions you have, or simply say hello. We'll get back to you promptly."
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
                      className="w-full py-3.5 rounded-lg font-semibold text-accent-foreground bg-accent hover:bg-accent/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                    >
                      {status === 'sending' ? 'Sending…' : home.contact.submitLabel}
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
