import { ToggleThemeButton } from '@/client/shared/components/toggleThemeButton'
import { Logo } from '@shared/components/logo'
import { SocialLinks } from '@/client/shared/components/socialLinks'

export function Footer() {
  return (
    <footer className="flex w-full flex-col items-center gap-10 border-t border-border py-8">
      <div className="flex w-full max-w-6xl px-4 items-start justify-between">
        <div>
          <Logo />
        </div>
        <div className="flex items-center gap-2">
          <SocialLinks />
          <ToggleThemeButton />
        </div>
      </div>
      <span className="text-sm md:text-base text-muted-foreground">
        &copy; {new Date().getFullYear()} rubensjunio. Todos os direitos reservados.
      </span>
    </footer>
  )
}
