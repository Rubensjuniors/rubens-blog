import Image from 'next/image'
import { Briefcase, GraduationCap } from 'lucide-react'
import { Profile } from './types'
import { parseBold } from '@shared/lib/parse-bold'

const API_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

async function getProfile(): Promise<Profile> {
  const res = await fetch(`${API_URL}/api/profile`, { next: { revalidate: 0 } })
  return res.json()
}

const iconMap = { education: GraduationCap, work: Briefcase }

export async function About() {
  const profile = await getProfile()

  return (
    <div className="py-6">
      <div className="grid md:grid-cols-[280px_1fr] gap-12 md:gap-16 items-start">
        <div className="space-y-6">
          <div className="w-full aspect-square rounded-2xl overflow-hidden ring-2 ring-primary/20 ring-offset-4 ring-offset-background">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={280}
              height={280}
              className="w-full h-full object-cover"
              priority
            />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg font-display font-medium tracking-tight">{profile.name}</h2>
            <p className="text-sm text-muted-foreground font-mono">{profile.role}</p>
            <p className="text-xs text-muted-foreground">
              {profile.age} anos · {profile.location}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-[0.15em]">Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {profile.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-secondary border border-border text-secondary-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-2">
            <p className="text-[11px] font-mono text-primary uppercase tracking-[0.15em]">Sobre</p>
            <h1 className="text-3xl md:text-4xl font-display font-light tracking-tight leading-[1.15]">
              Apaixonado por <span className="text-gradient font-normal">interfaces</span> e{' '}
              <span className="italic">experiências digitais</span>
            </h1>
          </div>

          <div className="space-y-4 text-[15px] text-muted-foreground leading-relaxed">
            {profile.bio.map((paragraph, i) => (
              <p key={i}>{parseBold(paragraph)}</p>
            ))}
            <p className="text-foreground font-display italic text-base">"{profile.quote}"</p>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-linear-to-r from-transparent via-border to-transparent my-16" />

      <div className="grid md:grid-cols-2 gap-12 md:gap-16">
        <div className="space-y-6">
          <div className="space-y-1">
            <p className="text-[11px] font-mono text-primary uppercase tracking-[0.15em]">Habilidades</p>
            <h2 className="text-xl font-display font-medium tracking-tight">Tecnologias</h2>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {profile.techIcons.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 hover:bg-secondary transition-colors"
              >
                <img src={tech.icon} alt={tech.name} className="w-8 h-8" />
                <span className="text-[10px] font-mono text-muted-foreground">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-1">
            <p className="text-[11px] font-mono text-primary uppercase tracking-[0.15em]">Trajetória</p>
            <h2 className="text-xl font-display font-medium tracking-tight">Jornada</h2>
          </div>
          <div className="space-y-0">
            {profile.timeline.map((item, i) => {
              const Icon = iconMap[item.type]
              return (
                <div key={i} className="relative pl-8 pb-8 last:pb-0">
                  {i < profile.timeline.length - 1 && (
                    <div className="absolute left-[11px] top-8 bottom-0 w-px bg-border" />
                  )}
                  <div className="absolute left-0 top-0.5 w-6 h-6 rounded-md bg-secondary border border-border flex items-center justify-center">
                    <Icon size={12} className="text-primary" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
                      {item.year}
                    </span>
                    <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
