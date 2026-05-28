'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SplitType from 'split-type'
import { Phone, MapPin, Star } from 'lucide-react'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { ParallaxLayer } from '@/components/primitives/ParallaxLayer'

gsap.registerPlugin(ScrollTrigger)

const heroImages = [
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?q=80&w=1920&auto=format&fit=crop',
]

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!headlineRef.current) return
    const split = new SplitType(headlineRef.current, { types: 'chars' })
    if (!split.chars) return
    headlineRef.current.style.overflow = 'hidden'

    gsap.from(split.chars, {
      yPercent: 120,
      opacity: 0,
      stagger: 0.035,
      duration: 0.9,
      ease: 'power4.out',
      delay: 0.2,
    })

    return () => split.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        <ParallaxLayer depth={0.25}>
          <img
            src={heroImages[0]}
            alt="Auto repair garage"
            className="h-[120%] w-full object-cover"
            style={{ objectPosition: 'center 30%' }}
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
            <Star className="h-3.5 w-3.5 fill-primary" />
            <span>4.5 ★ — 88 Google Reviews</span>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.05] tracking-tight text-foreground mb-6"
          >
            Your One-Stop Shop for Car Repairs
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Family-owned auto repair in Waterloo, ON. Expert oil changes, brake
            repair, tire services, and more — at affordable prices you can trust.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 items-center">
            <MagneticButton>
              <a
                href="tel:+15192420900"
                className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3.5 rounded-xl text-base font-semibold transition-all hover:shadow-xl hover:shadow-primary/30"
              >
                <Phone className="h-5 w-5" />
                Call (519) 242-0900
              </a>
            </MagneticButton>

            <a
              href="#services"
              className="flex items-center gap-2 border border-border text-foreground px-6 py-3.5 rounded-xl text-base font-semibold hover:bg-surface transition-colors"
            >
              Our Services
            </a>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 mt-10 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            <span>632 Colby Dr A, Waterloo, ON — Open today</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Scroll</span>
        <div className="h-8 w-5 rounded-full border border-border flex justify-center">
          <div className="h-2 w-1 rounded-full bg-primary mt-1.5 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
