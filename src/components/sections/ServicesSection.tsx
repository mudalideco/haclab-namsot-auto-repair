'use client'

import {
  Wrench,
  Settings,
  Droplets,
  CircleDot,
  Car,
  Wind,
  Thermometer,
  ShieldCheck,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const services = [
  {
    icon: Droplets,
    title: 'Oil Changes',
    description: 'Full synthetic & conventional oil changes starting from . Keep your engine running smoothly.',
    featured: true,
  },
  {
    icon: Settings,
    title: 'Brake Pads & Rotors',
    description: 'Complete brake inspection, pad replacement, and rotor resurfacing or replacement.',
  },
  {
    icon: CircleDot,
    title: 'Transmission Fluid',
    description: 'Transmission flush and fluid replacement to extend the life of your transmission.',
  },
  {
    icon: Car,
    title: 'Tire Sales & Installation',
    description: 'New tires, mounting, balancing, and proper disposal of old tires.',
  },
  {
    icon: Wind,
    title: 'Wheel Balancing',
    description: 'Precision wheel balancing for a smoother ride and longer tire life.',
  },
  {
    icon: Wrench,
    title: 'Suspension Repair',
    description: 'Struts, shocks, and suspension components inspected and replaced as needed.',
  },
  {
    icon: Thermometer,
    title: 'AC Repair',
    description: 'Air conditioning diagnostics, recharge, and component repair.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety Inspections',
    description: 'Comprehensive vehicle safety inspections to keep you road-legal and safe.',
  },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/3 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            What We Do
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground">
            <SplitReveal type="words" stagger={0.04}>
              Full-Service Auto Repair
            </SplitReveal>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            From routine maintenance to major repairs, our certified technicians
            handle it all. Every job comes with honest pricing and quality
            workmanship.
          </p>
        </div>

        {/* Services Grid (Bento) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className={`group relative rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                service.featured
                  ? 'border-primary/40 bg-primary/5 hover:bg-primary/10 hover:border-primary/60'
                  : 'border-border bg-surface hover:bg-surface/80 hover:border-primary/30'
              } ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div
                className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                  service.featured
                    ? 'bg-primary/20 text-primary'
                    : 'bg-muted text-muted-foreground group-hover:text-primary group-hover:bg-primary/10'
                } transition-colors`}
              >
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Not sure what you need? We&apos;ll diagnose it first.
          </p>
          <a
            href="tel:+15192420900"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/25"
          >
            Call for a Free Estimate
          </a>
        </div>
      </div>
    </section>
  )
}
