import { NextResponse } from 'next/server'

const profile = {
  name: 'Rubens Junior',
  role: 'Software Engenieer',
  age: 22,
  location: 'Minas Gerais, BR',
  photo: '/images/my-photo.webp',
  bio: [
    'Olá, eu sou **Rubens**, tenho 22 anos e sou apaixonado pelo mundo da **tecnologia**. Desde pequeno, sempre fui fascinado pelo funcionamento de sites e aplicativos, e como eles eram feitos — especialmente pela parte visual, trabalhar com fontes, cores e interatividade. Acho isso muito maneiro, por isso resolvi focar na parte do **front-end**.',
    'Tive meu primeiro contato com a programação aos **17 anos** quando decidi entrar em um curso de informática, onde aprendi **HTML** e **CSS**.',
    'Atualmente, sou formado em **Análise e Desenvolvimento de Sistemas** e atuando como **Software Engineer Junior na Hotmart**.',
    'Gosto de trabalhar com outras pessoas, aprender coisas novas e tento ensinar também. Ainda sou jovem na área, então ensinar é uma forma de aprender para mim. Por isso, resolvi criar este **blog** onde quero compartilhar meus aprendizados do dia a dia.',
    'Quando não estou na frente do computador trabalhando ou estudando, gosto de praticar alguns esportes, como andar de bike, corrida, musculação, entre vários outros.'
  ],
  quote:
    'Minha jornada como programador está apenas começando. Estou animado para ver para onde ela me levará e ansioso para continuar criando e aprendendo a cada dia.',
  stack: ['HTML', 'CSS', 'SASS', 'Tailwind', 'JavaScript', 'TypeScript', 'React', 'Shadcn'],
  techIcons: [
    { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'Sass', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg' },
    {
      name: 'Tailwind',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'
    },
    {
      name: 'JavaScript',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
    },
    {
      name: 'TypeScript',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg'
    },
    { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Shadcn', icon: 'https://cdn.simpleicons.org/shadcnui' }
  ],
  timeline: [
    {
      year: '17 anos',
      title: 'Primeiro contato com programação',
      desc: 'Curso de informática onde aprendi HTML e CSS.',
      type: 'education'
    },
    {
      year: 'Mai 2022 — Mar 2023',
      title: 'Jovem Aprendiz — Hotmart',
      desc: 'Primeiro contato profissional com tecnologia, atuando como jovem aprendiz.',
      type: 'work'
    },
    {
      year: 'Mai 2023 — Jul 2024',
      title: 'Software Engineer Intern — Hotmart',
      desc: 'Estágio em engenharia de software, desenvolvendo interfaces e contribuindo em projetos front-end.',
      type: 'work'
    },
    {
      year: 'Jun 2025',
      title: 'Formado em Análise e Desenvolvimento de Sistemas',
      desc: 'Conclusão da graduação em ADS.',
      type: 'education'
    },
    {
      year: 'Jul 2024 — Presente',
      title: 'Software Engineer Jr — Hotmart',
      desc: 'Atuando como engenheiro de software júnior',
      type: 'work'
    }
  ]
}

export async function GET() {
  return NextResponse.json(profile, {
    headers: {
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200'
    }
  })
}
