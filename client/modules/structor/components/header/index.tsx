'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Logo } from '@/client/shared/components/logo'
import { SocialLinks } from '@/client/shared/components/socialLinks'
import { ToggleThemeButton } from '@/client/shared/components/toggleThemeButton'

const navLinks = [
  { label: 'Início', href: '#', active: true },
  { label: 'Artigos', href: '#artigos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' }
]

export function Header() {
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(latest > prev && latest > 80)
  })

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
        className="sticky top-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border"
      >
        <div className="max-w-6xl mx-auto px-4 h-14 sm:h-16 flex items-center justify-between">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`px-3.5 py-2 rounded-md text-sm transition-all duration-150 ${
                  link.active ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <SocialLinks className="hidden sm:flex" />
            <ToggleThemeButton />
          </div>
        </div>

        <div className="md:hidden border-t border-border">
          <nav className="flex overflow-x-auto scrollbar-hide px-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`shrink-0 px-4 py-2.5 text-sm whitespace-nowrap border-b-2 transition-all duration-150 ${
                  link.active
                    ? 'text-foreground font-medium border-primary'
                    : 'text-muted-foreground border-transparent hover:text-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </motion.header>
    </>
  )
}
