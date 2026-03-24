import { ToggleThemeButton } from '@/client/shared/components/toggleThemeButton'
import { Logo } from '@shared/components/logo'
import { SocialLinks } from '@/client/shared/components/socialLinks'

export function Footer() {
  return (
    <footer className="flex w-full flex-col items-center gap-10 border-t border-border py-8">
      <div className="flex w-full max-w-6xl px-4 items-start justify-center md:justify-between flex-wrap gap-4">
        <div>
          <Logo />
        </div>
        <div className="flex items-center gap-2 ali">
          <SocialLinks />
          <ToggleThemeButton className='hidden md:flex'/>
        </div>
      </div>
      <span className="px-4 text-sm md:text-base text-center text-muted-foreground">
        &copy; {new Date().getFullYear()} rubensjunio. Todos os direitos reservados.
      </span>
    </footer>
  )
}
