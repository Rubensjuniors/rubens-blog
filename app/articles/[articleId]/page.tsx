import { notFound } from 'next/navigation'
import { articles } from '#content'
import { MDXContent } from '@/client/shared/components/mdx-content'

interface Props {
  params: Promise<{ articleId: string }>
}

export async function generateStaticParams() {
  return articles.filter((a) => a.published).map((a) => ({ articleId: a.slug.split('/').pop() }))
}

export async function generateMetadata({ params }: Props) {
  const { articleId } = await params
  const article = articles.find((a) => a.slug.endsWith(articleId))
  if (!article) return {}
  return { title: article.title, description: article.excerpt }
}

export default async function ArticlePage({ params }: Props) {
  const { articleId } = await params
  const article = articles.find((a) => a.slug.endsWith(articleId))

  if (!article || !article.published) notFound()

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <div className="mb-10 space-y-4">
        <span className="text-[10px] font-mono font-medium text-primary uppercase tracking-[0.15em] px-2 py-0.5 rounded-md bg-primary/8 border border-primary/15">
          {article.tag}
        </span>
        <h1 className="text-3xl md:text-4xl font-display font-medium tracking-tight leading-snug">
          {article.title}
        </h1>
        <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
          <time>
            {new Date(article.date).toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
          </time>
          <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
          <span>{article.readTime} de leitura</span>
        </div>
      </div>

      <MDXContent code={article.body} />
    </main>
  )
}
