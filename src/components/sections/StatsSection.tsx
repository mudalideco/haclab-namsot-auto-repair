'use client'

import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { Star, ThumbsUp, Calendar, Award } from 'lucide-react'

const stats = [
  {
    icon: Star,
    value: 88,
    suffix: '+',
    label: 'Google Reviews',
    sublabel: '4.5 ★ average rating',
    decimals: 0,
  },
  {
    icon: ThumbsUp,
    value: 4.5,
    suffix: ' ★',
    label: 'Customer Rating',
    sublabel: 'Verified reviews',
    decimals: 1,
  },
  {
    icon: Calendar,
    value: 7,
    suffix: '/7',
    label: 'Service Days',
    sublabel: 'We\'re here when you need us',
    decimals: 0,
  },
  {
    icon: Award,
    value: 15,
    suffix: '+',
    label: 'Years Experience',
    sublabel: 'Family-owned & operated',
    decimals: 0,
  },
]

export function StatsSection() {
  return (
    <section className="relative py-20 sm:py-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/3 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative text-center p-6 rounded-2xl border border-border bg-surface/50 backdrop-blur-sm"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
                <CountUp
                  end={stat.value}
                  decimals={stat.decimals}
                  duration={2.5}
                  suffix={stat.suffix}
                  useEasing
                />
              </p>
              <p className="mt-1.5 font-semibold text-sm text-foreground">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {stat.sublabel}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
