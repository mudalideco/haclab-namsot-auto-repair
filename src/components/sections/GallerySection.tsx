'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Wrench, Clock, BadgeCheck } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const promises = [
  {
    icon: BadgeCheck,
    title: 'Certified Technicians',
    description:
      'Our team has the training and experience to handle any make and model.',
  },
  {
    icon: ShieldCheck,
    title: 'Warranty on All Repairs',
    description:
      'We stand behind our work with a comprehensive warranty on parts and labor.',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    description:
      'Most services completed same day. We respect your time and schedule.',
  },
  {
    icon: Wrench,
    title: 'All Makes & Models',
    description:
      'From sedans to trucks, domestic to import — we work on them all.',
  },
]

const images = [
  {
    src: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=600&auto=format&fit=crop',
    alt: 'Auto repair shop workspace',
  },
  {
    src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop',
    alt: 'Mechanics working together',
  },
  {
    src: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?q=80&w=600&auto=format&fit=crop',
    alt: 'Mechanic repairing vehicle',
  },
  {
    src: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=600&auto=format&fit=crop',
    alt: 'Car engine repair',
  },
]

export function GallerySection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Our Promise
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            <SplitReveal type="words" stagger={0.04}>
              Quality You Can See & Trust
            </SplitReveal>
          </h2>
        </div>

        {/* Promise cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {promises.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center p-5 rounded-xl border border-border bg-surface"
            >
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-heading font-semibold text-foreground mb-1">
                {p.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {p.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="relative overflow-hidden rounded-xl group"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-48 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
