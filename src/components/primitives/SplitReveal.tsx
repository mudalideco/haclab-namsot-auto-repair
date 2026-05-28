'use client'

import { useEffect, useRef, type ElementType } from 'react'
import SplitType from 'split-type'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SplitRevealProps {
  children: string
  as?: ElementType
  type?: 'chars' | 'words' | 'lines'
  stagger?: number
  className?: string
  once?: boolean
}

export function SplitReveal({
  children,
  as: Tag = 'span',
  type = 'chars',
  stagger = 0.03,
  className,
  once = true,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const split = new SplitType(ref.current, { types: type })
    const items =
      type === 'chars'
        ? split.chars
        : type === 'words'
          ? split.words
          : split.lines
    if (!items) return
    ref.current.style.overflow = 'hidden'
    gsap.from(items, {
      yPercent: 110,
      opacity: 0,
      stagger,
      duration: 0.75,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 88%',
        once,
      },
    })
    return () => split.revert()
  }, [type, stagger, once])
  return (
    <Tag ref={ref as unknown as React.Ref<HTMLElement>} className={className}>
      {children}
    </Tag>
  )
}
