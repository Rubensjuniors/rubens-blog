import { NavLink } from '@/client/shared/components/navLink'
import { Logo } from '@/client/shared/components/logo'
import { SocialLinks } from '@/client/shared/components/socialLinks'
import { ToggleThemeButton } from '@/client/shared/components/toggleThemeButton'

const navLinks = [
  { label: 'Início', href: '/' },
  { label: 'Artigos', href: '/articles' },
  { label: 'Sobre', href: '/about' }
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border">
      <div className="max-w-6xl mx-auto px-4 h-14 sm:h-16 flex items-center justify-between">
        <Logo />

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              href={link.href}
              className="px-3.5 py-2 rounded-md text-sm transition-all duration-150"
              activeClassName="text-foreground font-medium"
              inactiveClassName="text-muted-foreground hover:text-foreground"
              prefetch
            >
              {link.label}
            </NavLink>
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
            <NavLink
              key={link.label}
              href={link.href}
              className="shrink-0 px-4 py-2.5 text-sm whitespace-nowrap border-b-2 transition-all duration-150"
              activeClassName="text-foreground font-medium border-primary"
              inactiveClassName="text-muted-foreground border-transparent hover:text-foreground"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
