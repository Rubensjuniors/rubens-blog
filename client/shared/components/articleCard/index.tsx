import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ArticleCardProps } from './types'
import Image from 'next/image'

export function ArticleCard({ title, excerpt, date, readTime, tag, image, slug }: ArticleCardProps) {
  return (
    <article className="group cursor-pointer">
      <Link href={`/articles/${slug}`} prefetch>
        <div className="rounded-xl overflow-hidden border border-border hover:border-glow hover:shadow-glow transition-all duration-300 bg-card h-full flex flex-col">
          <div className="relative h-44 overflow-hidden">
            {image && (
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <div className="absolute top-3 left-3">
              <span className="text-[10px] font-mono font-medium text-primary-foreground bg-primary/90 backdrop-blur-sm px-2 py-0.5 rounded uppercase tracking-[0.12em]">
                {tag}
              </span>
            </div>
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <h3 className="text-base font-display font-medium tracking-tight leading-snug text-foreground group-hover:text-primary transition-colors duration-200">
                {title}
              </h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2">{excerpt}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-mono">
                <time>{date}</time>
                <span className="w-0.5 h-0.5 rounded-full bg-muted-foreground/40" />
                <span>{readTime}</span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
