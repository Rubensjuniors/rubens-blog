export interface ArticleCardProps {
  title: string
  excerpt: string
  image?: string
  date: string
  readTime: string
  tag: string
  index: number
  slug: string
}

export interface FeaturedArticleCardProps extends ArticleCardProps {}
