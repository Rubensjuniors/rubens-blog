'use client'

import { useEffect, useRef, useState } from 'react'
import { ArticleCard } from '@shared/components/articleCard'
import { Spinner } from '@/client/shared/components/ui/spinner'

const PAGE_SIZE = 6

interface Article {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  tag: string
  image?: string
}

interface ArticlesListProps {
  articles: Article[]
}

export function ArticlesList({ articles }: ArticlesListProps) {
  const [count, setCount] = useState(PAGE_SIZE)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCount((prev) => Math.min(prev + PAGE_SIZE, articles.length))
        }
      },
      { threshold: 0.1 }
    )

    if (sentinelRef.current) observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [articles.length])

  const visible = articles.slice(0, count)
  const hasMore = count < articles.length

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((article, i) => (
          <ArticleCard
            key={article.slug}
            index={i + 1}
            slug={article.slug.split('/').pop()!}
            title={article.title}
            excerpt={article.excerpt}
            date={article.date}
            readTime={article.readTime}
            tag={article.tag}
            image={article.image}
          />
        ))}
      </div>

      {hasMore && (
        <div ref={sentinelRef} className="flex justify-center py-8">
          <Spinner />
        </div>
      )}
    </>
  )
}
