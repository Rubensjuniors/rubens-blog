import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { MDXContent } from '@/client/shared/components/mdx-content'
import { ArticleData } from './types'
import { ReadingProgress } from './components/readingProgress'
import { ArticleHeader } from './components/articleHeader'
import { TableOfContents } from './components/tableOfContents'

interface ArticleReaderProps {
  article: ArticleData
}

export function ArticleReader({ article }: ArticleReaderProps) {
  return (
    <>
      <ReadingProgress />

      <div className="max-w-6xl mx-auto py-6 md:py-12 overflow-x-hidden">
        <Link
          href="/articles"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          Voltar aos artigos
        </Link>

        <div className="grid lg:grid-cols-[1fr_220px] gap-12 lg:gap-16">
          <div className="min-w-0">
            <ArticleHeader
              title={article.title}
              tag={article.tag}
              date={article.date}
              readTime={article.readTime}
              image={article.image}
            />

            <MDXContent code={article.body} />
          </div>

          <TableOfContents title={article.title} />
        </div>
      </div>
    </>
  )
}
