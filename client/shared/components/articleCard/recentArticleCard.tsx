import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ArticleCardProps } from './types'
import Image from 'next/image'

export function RecentArticleCard({ title, excerpt, date, readTime, image, tag, slug }: ArticleCardProps) {
  return (
    <article className="group cursor-pointer col-span-full">
      <Link href={`/articles/${slug}`} prefetch>
        <div className="grid md:grid-cols-2 gap-0 rounded-xl overflow-hidden border border-border hover:border-glow hover:shadow-glow transition-all duration-300 bg-card">
          <div className="relative h-64 md:h-auto overflow-hidden">
            {image && (
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-linear-to-r from-transparent to-card/20 md:block hidden" />
          </div>
          <div className="p-4 md:p-10 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono font-medium text-primary uppercase tracking-[0.15em] px-2 py-0.5 rounded bg-primary/8 border border-primary/10">
                {tag}
              </span>
              <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest px-2 py-0.5 rounded bg-accent">
                Recente
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-medium tracking-tight leading-snug text-foreground group-hover:text-primary transition-colors duration-200">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{excerpt}</p>
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                <time>{date}</time>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                <span>{readTime}</span>
              </div>
              <ArrowUpRight
                size={18}
                className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
