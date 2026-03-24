import { ArticlesSection } from './components/articlesSection'
import { Intro } from './components/intro'

export function StartPage() {
  return (
    <div className='pb-8'>
      <Intro />
      <ArticlesSection />
    </div>
  )
}
