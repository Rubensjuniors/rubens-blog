'use client'

import * as runtime from 'react/jsx-runtime'

interface MDXContentProps {
  code: string
}

function getMDXComponent(code: string) {
  const fn = new Function(code)
  return fn({ ...runtime }).default
}

export function MDXContent({ code }: MDXContentProps) {
  const Component = getMDXComponent(code)
  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none overflow-x-hidden">
      <Component />
    </article>
  )
}
