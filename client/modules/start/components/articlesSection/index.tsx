import Link from 'next/link'
import { articles } from '#content'
import { ArticleCard } from '@shared/components/articleCard'
import { RecentArticleCard } from '@shared/components/articleCard/recentArticleCard'

const RECENT_LIMIT = 3

export function ArticlesSection() {
  const published = articles
    .filter((a) => a.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const [featured, ...rest] = published
  const recent = rest.slice(0, RECENT_LIMIT)

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-display font-medium tracking-tight flex items-center gap-2">
            <span className="bg-primary w-1 h-5 block rounded-full" />
            Artigos recentes
          </h2>
          <p className="text-sm text-muted-foreground">Conteúdo técnico sobre desenvolvimento web</p>
        </div>
        <Link
          href="/articles"
          className="hidden md:block text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
        >
          Ver todos →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured && (
          <RecentArticleCard
            key={featured.slug}
            index={0}
            slug={featured.slug.split('/').pop()!}
            title={featured.title}
            excerpt={featured.excerpt}
            date={new Date(featured.date).toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
            readTime={featured.readTime}
            tag={featured.tag}
            image={featured.image}
          />
        )}

        {recent.map((article, i) => (
          <ArticleCard
            key={article.slug}
            index={i + 1}
            slug={article.slug.split('/').pop()!}
            title={article.title}
            excerpt={article.excerpt}
            date={new Date(article.date).toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
            readTime={article.readTime}
            tag={article.tag}
            image={article.image}
          />
        ))}
      </div>

      <div className='flex items-center justify-center'>
        <Link
          href="/articles"
          className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
        >
          Ver todos →
        </Link>
      </div>
    </section>
  )
}
