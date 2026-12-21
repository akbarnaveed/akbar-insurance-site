import { Helmet } from '@dr.pogodin/react-helmet';
import { WHATSAPP_URL } from '@/config/site-links';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Phone, MessageCircle, ShieldCheck, CheckCircle } from 'lucide-react';
import { about } from 'virtual:content';

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Akbar Insurance Broker — Independent Broker, Concord ON</title>
        <meta name="description" content="Meet Akbar Insurance Broker — a licensed, independent broker in Concord, ON. We work for you, not the insurers, to find the right coverage at the right price." />
        <link rel="canonical" href="https://akbarinsurance.ca/about" />
        <meta property="og:title" content="About Akbar Insurance Broker — Independent Broker, Concord ON" />
        <meta property="og:description" content="Meet Akbar Insurance Broker — a licensed, independent broker in Concord, ON. We work for you, not the insurers, to find the right coverage at the right price." />
        <meta property="og:image" content="https://akbarinsurance.ca/og-image.png" />
        <meta property="og:url" content="https://akbarinsurance.ca/about" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://akbarinsurance.ca/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          '@id': 'https://akbarinsurance.ca/about#webpage',
          name: 'About Akbar Insurance Broker',
          url: 'https://akbarinsurance.ca/about',
          isPartOf: { '@id': 'https://akbarinsurance.ca/#website' },
          about: { '@id': 'https://akbarinsurance.ca/#organization' },
        }).replace(/</g, '\u003c')}</script>
      </Helmet>

      <main>
        {/* ── Hero ── */}
        <section className="bg-primary text-primary-foreground py-20">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' as const }}
              className="flex flex-col gap-5"
            >
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                {about.hero.headline}
              </h1>
              <p className="text-lg text-primary-foreground/75 leading-relaxed">
                {about.hero.subheadline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' as const, delay: 0.15 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img
                src="/airo-assets/images/pages/about/hero"
                alt="Akbar Insurance Broker meeting with a client"
                className="w-full h-72 md:h-96 object-cover"
                loading="eager"
                fetchPriority="high"
                width={600}
                height={384}
              />
            </motion.div>
          </div>
        </section>

        {/* ── Yellow bar ── */}
        <div className="w-full h-3 bg-accent" />

        {/* ── Our Story ── */}
        <section className="bg-white py-20">
          <div className="max-w-4xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
                {about.story.heading}
              </h2>
              <div className="flex flex-col gap-5">
                {about.story.paragraphs.map((p) => (
                  <p key={p.id} className="text-muted-foreground text-lg leading-relaxed">
                    {p.text}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="bg-muted py-20">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-primary">
                {about.values.heading}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {about.values.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' as const }}
                  className="bg-white rounded-xl p-6 shadow-sm flex gap-4"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckCircle className="h-6 w-6" style={{ color: 'hsl(var(--accent))' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Credentials ── */}
        <section className="bg-white py-20">
          <div className="max-w-4xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
                {about.credentials.heading}
              </h2>
              <div className="flex flex-col gap-5">
                {about.credentials.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-5 rounded-xl border border-border"
                  >
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'hsl(var(--accent) / 0.15)' }}
                    >
                      <ShieldCheck className="h-5 w-5" style={{ color: 'hsl(var(--accent))' }} />
                    </div>
                    <div>
                      <p className="font-semibold text-primary mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="flex flex-col items-center gap-4"
            >
              <h2 className="text-3xl md:text-4xl font-bold">
                {about.cta.heading}
              </h2>
              <p className="text-primary-foreground/75 text-lg">
                {about.cta.subheading}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <Link
                  to="/contact"
                  className="px-6 py-3 rounded-md font-semibold bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
                >
                  {about.cta.buttonLabel}
                </Link>
                <a
                  href="tel:4377716815"
                  className="px-6 py-3 rounded-md font-semibold border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>{about.cta.phone}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-md font-semibold border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
