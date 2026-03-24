import { ReactNode } from 'react'
import { Header } from './components/header'
import { Footer } from './components/footer'

export function Structor({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4">{children}</main>
      <Footer />
    </>
  )
}
