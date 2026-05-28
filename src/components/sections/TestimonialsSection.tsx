'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'Great service, fair prices, and honest work. They fixed my brakes and didn\'t try to upsell me on things I didn\'t need. Rare find!',
    rating: 5,
    source: 'Google',
  },
  {
    name: 'James K.',
    text: 'Been coming here for years. Namsot Auto is the only shop I trust with my truck. They do quality tire work and always get it done on time.',
    rating: 5,
    source: 'Google',
  },
  {
    name: 'Linda T.',
    text: 'My AC stopped working in the middle of summer and they got me in same day. Fair price and my car was ice cold again. Highly recommend!',
    rating: 5,
    source: 'Google',
  },
  {
    name: 'Mike R.',
    text: 'Best oil change place in Waterloo. Quick, professional, and they actually check your car instead of just changing the oil. Knowledgeable team.',
    rating: 4,
    source: 'Google',
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-surface/50" />
      <div className="absolute -right-40 bottom-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            <SplitReveal type="words" stagger={0.04}>
              What Our Customers Say
            </SplitReveal>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-lg">
            We let our work speak for itself. Here&apos;s what the people of Waterloo
            have to say about Namsot Auto Repairs.
          </p>
        </div>

        {/* Testimonials grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className="relative rounded-2xl border border-border bg-background p-6 sm:p-8 hover:border-primary/30 transition-colors"
            >
              <Quote className="h-8 w-8 text-primary/20 absolute top-6 right-6" />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < t.rating
                        ? 'fill-primary text-primary'
                        : 'text-muted'
                    }`}
                  />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.source}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Google review CTA */}
        <div className="text-center mt-12">
          <a
            href="https://search.google.com/local/reviews?q=Namsot+Auto+Repairs+Waterloo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark text-sm font-semibold transition-colors"
          >
            <Star className="h-4 w-4 fill-primary" />
            Read all 88 reviews on Google
          </a>
        </div>
      </div>
    </section>
  )
}
