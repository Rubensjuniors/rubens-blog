import { Logo } from "@shared/components/logo";
import { SocialLinks } from "@shared/components/social-links";

export function Footer() {
  return (
    <footer className="flex w-full flex-col items-center gap-10 border-t border-border px-4 py-8">
      <div className="flex w-full max-w-6xl items-start justify-between">
        <div>
          <Logo />
        </div>
        <SocialLinks />
      </div>
      <span className="text-sm md:text-base text-muted-foreground">
        &copy; {new Date().getFullYear()} rubensjunio. Todos os direitos reservados.
      </span>
    </footer>
  );
}
