import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { services } from 'virtual:content';
import { ContentListContext } from '@airo/content';

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Insurance Services in Concord, ON — Akbar Insurance Broker</title>
        <meta name="description" content="Auto, home, tenant, business, professional liability &amp; commercial general liability insurance in Concord, ON. Akbar Insurance Broker compares the market for you." />
        <link rel="canonical" href="https://akbarinsurance.ca/services" />
        <meta property="og:title" content="Insurance Services in Concord, ON — Akbar Insurance Broker" />
        <meta property="og:description" content="Auto, home, tenant, business, professional liability &amp; commercial general liability insurance in Concord, ON. Akbar Insurance Broker compares the market for you." />
        <meta property="og:image" content="https://akbarinsurance.ca/og-image.png" />
        <meta property="og:url" content="https://akbarinsurance.ca/services" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://akbarinsurance.ca/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': 'https://akbarinsurance.ca/services#webpage',
          name: 'Insurance Services in Concord, ON',
          url: 'https://akbarinsurance.ca/services',
          isPartOf: { '@id': 'https://akbarinsurance.ca/#website' },
          about: { '@id': 'https://akbarinsurance.ca/#organization' },
          description: 'Auto, home, tenant, business, professional, and commercial general liability insurance brokerage services in Concord, Ontario.',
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
                {services.hero.headline}
              </h1>
              <p className="text-lg text-primary-foreground/75 max-w-2xl leading-relaxed">
                {services.hero.subheadline}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Yellow bar ── */}
        <div className="w-full h-3 bg-accent" />

        {/* ── Why a broker ── */}
        <section className="bg-white py-20">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Text */}
              <div className="flex flex-col gap-5">
                <h2 className="text-3xl font-bold text-primary">
                  {services.intro.heading}
                </h2>
                <ContentListContext field="services.intro.body">
                  {services.intro.body.map((p) => (
                    <p key={p.id} className="text-muted-foreground leading-relaxed">
                      {p.text}
                    </p>
                  ))}
                </ContentListContext>
              </div>

              {/* Points */}
              <div className="flex flex-col gap-4">
                <ContentListContext field="services.intro.points">
                  {services.intro.points.map((pt) => (
                    <div
                      key={pt.id}
                      className="flex items-start gap-4 p-5 rounded-xl border border-border bg-muted"
                    >
                      <CheckCircle
                        className="h-5 w-5 flex-shrink-0 mt-0.5"
                        style={{ color: 'hsl(var(--accent))' }}
                      />
                      <div>
                        <p className="font-semibold text-primary text-sm">
                          {pt.label}
                        </p>
                        <p className="text-muted-foreground text-sm mt-0.5">
                          {pt.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </ContentListContext>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Services grid ── */}
        <section className="bg-muted py-20">
          <div className="max-w-6xl mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="text-3xl font-bold text-primary text-center mb-12"
            >
              What We Cover
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ContentListContext field="services.services">
                {services.services.map((svc, i) => (
                  <motion.div
                    key={svc.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' as const, delay: i * 0.07 }}
                    className="bg-white rounded-2xl p-6 flex flex-col gap-4 border-l-4 shadow-sm"
                    style={{ borderLeftColor: 'hsl(var(--accent))' }}
                  >
                    <h3 className="text-lg font-bold text-primary">
                      {svc.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {svc.description}
                    </p>
                    <ul className="flex flex-col gap-2 mt-auto">
                      {svc.bullets.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2 text-sm text-foreground">
                          <CheckCircle
                            className="h-4 w-4 flex-shrink-0 mt-0.5"
                            style={{ color: 'hsl(var(--accent))' }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline"
                      style={{ color: 'hsl(var(--accent))' }}
                    >
                      Get a Quote <ArrowRight className="h-4 w-4" />
                    </Link>
                  </motion.div>
                ))}
              </ContentListContext>
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-2xl mx-auto px-4 text-center flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="flex flex-col items-center gap-4"
            >
              <h2 className="text-3xl font-bold">
                {services.cta.heading}
              </h2>
              <p className="text-primary-foreground/75 leading-relaxed">
                {services.cta.body}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-primary transition-colors hover:brightness-90"
                style={{ background: 'hsl(var(--accent))' }}
              >
                {services.cta.buttonLabel} <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
