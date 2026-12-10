export interface Skill {
  name: string
  path: string
}

export interface ProductCardProps {
  title?: string
  description?: string
  tags?: string[]
  imageUrl?: string[]
  imageAlt?: string[]
}

export interface ContentProps {
  title?: string
  description?: string
  skills?: Skill[]
  imageUrls?: string[]
  imageAlt?: string
}

export interface NavigationItem {
  name: string
  url: string
}
