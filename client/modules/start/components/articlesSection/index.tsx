import { ArticleCard } from '@/client/shared/components/articleCard'
import { RecentArticleCard } from '@/client/shared/components/articleCard/recentArticleCard'

const articles = [
  {
    title: 'Escopos no JavaScript: Global, Local, Bloco e Léxico',
    excerpt:
      'O conceito de escopo é fundamental no JavaScript. Entender cada tipo — global, de função, de bloco e léxico — é essencial para escrever um código eficiente, previsível e livre de bugs sutis.',
    date: '10 set 2024',
    readTime: '4 min',
    image: '/article-eventloop.jpg',
    tag: 'JavaScript',
    featured: true
  },
  {
    title: 'O que São Closures no JavaScript?',
    excerpt:
      'Closures é um conceito fundamental em JavaScript. Conforme o MDN, muitos profissionais ainda possuem dúvidas a respeito do que são closures.',
    date: '10 set 2024',
    readTime: '3 min',
    image: '/article-eventloop.jpg',
    tag: 'JavaScript'
  },
  {
    title: 'Pilha de Chamadas — Call Stack',
    excerpt:
      'Como o JavaScript gerencia o fluxo de execução das suas funções? A resposta está na pilha de chamadas (call stack).',
    date: '08 set 2024',
    readTime: '5 min',
    image: '/article-eventloop.jpg',
    tag: 'Fundamentos'
  },
  {
    title: 'Event Loop: Como o JS Lida com Assincronismo',
    excerpt:
      'O Event Loop é o coração da execução assíncrona no JavaScript. Entenda como callbacks, promises e microtasks se encaixam.',
    date: '02 set 2024',
    readTime: '6 min',
    image: '/article-eventloop.jpg',
    tag: 'JavaScript'
  },
  {
    title: 'React Hooks: useState e useEffect na Prática',
    excerpt:
      'Um guia prático sobre os dois hooks mais utilizados no React. Como e quando usar, armadilhas comuns e boas práticas.',
    date: '28 ago 2024',
    readTime: '7 min',
    image: '/article-eventloop.jpg',
    tag: 'React'
  }
]

export function ArticlesSection() {
  const featured = articles.find((a) => a.featured)
  const regular = articles.filter((a) => !a.featured)
  const filtered = regular
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-display font-medium tracking-tight flex items-center gap-1">
          <span className="bg-primary w-1 h-5 block rounded-full" /> Artigos
        </h2>
        <p className="text-sm text-muted-foreground">Conteúdo técnico sobre desenvolvimento web</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {featured && <RecentArticleCard {...featured} />}

        {filtered.map((article) => (
          <ArticleCard key={article.title} {...article} />
        ))}
      </div>
    </section>
  )
}
