'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Users, ThumbsUp } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const values = [
  {
    icon: ShieldCheck,
    title: 'Honest Diagnostics',
    description:
      'We never recommend work you don\'t need. If something can wait, we\'ll tell you.',
  },
  {
    icon: Users,
    title: 'Family-Run Since Day One',
    description:
      'Built on trust, word-of-mouth referrals, and treating every customer like a neighbor.',
  },
  {
    icon: ThumbsUp,
    title: 'Quality Parts & Workmanship',
    description:
      'We use quality parts and stand behind every repair with our satisfaction guarantee.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?q=80&w=800&auto=format&fit=crop"
                alt="Namsot Auto Repairs mechanic at work"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-4 -right-4 bg-surface border border-border rounded-xl p-4 shadow-xl max-w-[200px]">
              <p className="text-2xl font-heading font-bold text-primary">4.5 ★</p>
              <p className="text-xs text-muted-foreground mt-1">
                From 88 verified Google reviews
              </p>
            </div>
          </motion.div>

          {/* Content side */}
          <div>
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              About Us
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground">
              <SplitReveal type="words" stagger={0.04}>
                Trusted by Waterloo drivers since day one
              </SplitReveal>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              At Namsot Auto Repairs & Tire Works, we know your car is more than
              just a way to get around — it&apos;s how you get to work, pick up the kids,
              and make weekend memories. That&apos;s why every repair we do is done with
              care, honesty, and skill.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Located at 632 Colby Dr A in Waterloo, we&apos;ve built our reputation on
              fair pricing, clear communication, and quality work. Whether it&apos;s a
              simple oil change or a full brake job, you can count on us to get it
              right the first time.
            </p>

            {/* Values */}
            <div className="mt-8 space-y-5">
              {values.map((v) => (
                <div key={v.title} className="flex gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">
                      {v.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {v.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="tel:+15192420900"
              className="mt-8 inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/25"
            >
              Book Your Appointment
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
