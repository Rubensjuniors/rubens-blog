import { articles } from '#content'

export function Intro() {
  const count = articles.filter((a) => a.published).length
  return (
    <section className="max-w-6xl mx-auto py-6 md:py-28">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
        <div className="space-y-6 max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-light tracking-tight leading-[1.1]">
            Escrevendo sobre <span className="text-primary italic">código</span> e tudo que aprendo no
            caminho.
          </h1>

          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl">
            Sou Rubens Junio, engenheiro de software apaixonado por tecnologia. Aqui escrevo sobre JavaScript,
            arquitetura e as decisões que tornam o código mais elegante — uma linha de cada vez.
          </p>

          <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
            {count} {count === 1 ? 'artigo publicado' : 'artigos publicados'}
          </span>
        </div>
      </div>
    </section>
  )
}
