export interface Skill {
  name: string
  path: string
}

export interface ProductCardProps {
  slug: string
  title?: string
  date? : string
  description?: string
  tags?: string[]
  imageUrl?: string[]
  imageAlt?: string[]
  link?: string[]
}

export interface ContentProps {
  slug: string
}

export interface NavigationItem {
  name: string
  url: string
}
