'use client'

import { useEffect, useState } from 'react'

interface TOCSection {
  id: string
  title: string
}

interface TableOfContentsProps {
  title: string
}

export function TableOfContents({ title }: TableOfContentsProps) {
  const [sections, setSections] = useState<TOCSection[]>([])
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const headings = document.querySelectorAll('article h2[id]')
    const items: TOCSection[] = Array.from(headings).map((h) => ({
      id: h.id,
      title: h.textContent ?? ''
    }))
    setSections(items)

    if (items.length > 0) setActiveSection(items[0].id)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px' }
    )

    headings.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  if (sections.length === 0) return null

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-6">
        <div className="space-y-3">
          <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-[0.15em]">
            Neste artigo
          </p>
          <nav className="space-y-1">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`block text-sm py-2 pl-4 border-l-2 transition-all duration-200 ${
                  activeSection === section.id
                    ? 'border-primary text-foreground font-medium'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                }`}
              >
                {section.title}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  )
}
