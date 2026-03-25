import { articles } from '#content'
import { ArticlesList } from './components/articlesList'

const formatted = articles
  .filter((a) => a.published)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    date: new Date(a.date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }),
    readTime: a.readTime,
    tag: a.tag,
    image: a.image
  }))

export function Articles() {
  return (
    <div className="py-6 space-y-6">
      <h2 className="text-xl font-display font-medium tracking-tight flex items-center gap-2">
        <span className="bg-primary w-1 h-5 block rounded-full" />
        Artigos
      </h2>

      <ArticlesList articles={formatted} />
    </div>
  )
}
