export interface TimelineItem {
  year: string
  title: string
  desc: string
  type: 'education' | 'work'
}

export interface TechIcon {
  name: string
  icon: string
}

export interface Profile {
  name: string
  role: string
  age: number
  location: string
  photo: string
  bio: string[]
  quote: string
  stack: string[]
  techIcons: TechIcon[]
  timeline: TimelineItem[]
}
