import { notFound } from 'next/navigation'
import { articles } from '#content'
import { ArticleReader } from '@/client/modules/articleReader'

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

  const formatted = {
    title: article.title,
    tag: article.tag,
    date: new Date(article.date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }),
    readTime: article.readTime,
    image: article.image,
    body: article.body
  }

  return <ArticleReader article={formatted} />
}
