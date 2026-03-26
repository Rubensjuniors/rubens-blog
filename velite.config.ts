import { defineConfig, defineCollection, s } from 'velite'
import rehypeSlug from 'rehype-slug'
import rehypePrettyCode from 'rehype-pretty-code'

const articles = defineCollection({
  name: 'Article',
  pattern: 'articles/**/*.mdx',
  schema: s.object({
    slug: s.path(),
    title: s.string(),
    excerpt: s.string(),
    date: s.isodate(),
    readTime: s.string(),
    tag: s.string(),
    published: s.boolean().optional().default(true),
    image: s.string().optional(),
    body: s.mdx()
  })
})

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true
  },
  mdx: {
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: {
            dark: 'one-dark-pro',
            light: 'github-light'
          },
          keepBackground: true,
          defaultLang: 'plaintext'
        }
      ]
    ]
  },
  collections: { articles }
})
