import Image from 'next/image'
import { Calendar, Clock } from 'lucide-react'

interface ArticleHeaderProps {
  title: string
  tag: string
  date: string
  readTime: string
  image?: string
}

export function ArticleHeader({ title, tag, date, readTime, image }: ArticleHeaderProps) {
  return (
    <header className="mb-12 space-y-6">
      {image && (
        <div className="relative hidden md:block w-full aspect-2/1 rounded-xl overflow-hidden">
          <Image
            src={image}
            alt={`Banner ${title}`}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover"
            priority
          />
        </div>
      )}

      <div className="flex items-center gap-3">
        <span className="text-[11px] font-mono font-medium text-primary uppercase tracking-[0.15em] px-2 py-0.5 rounded bg-primary/8 border border-primary/10">
          {tag}
        </span>
      </div>

      <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-display font-medium tracking-tight leading-[1.15]">
        {title}
      </h1>

      <div className="flex items-center gap-4 text-sm text-muted-foreground font-mono">
        <span className="flex items-center gap-1.5">
          <Calendar size={13} />
          {date}
        </span>
        <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
        <span className="flex items-center gap-1.5">
          <Clock size={13} />
          {readTime} de leitura
        </span>
      </div>

      <div className="h-px w-full bg-linear-to-r from-border via-border to-transparent" />
    </header>
  )
}
