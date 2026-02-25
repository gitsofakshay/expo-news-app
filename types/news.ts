export interface Article {
  article_id: string
  link: string
  title: string
  description: string | null
  content: string | null
  keywords: string[]
  creator: string[]
  language: string
  country: string[]
  category: string[]
  pubDate: string
  image_url: string | null
  video_url: string | null
  source_id: string
  source_name: string
  source_url: string
  source_icon: string | null
}

export interface NewsResponse {
  status: string
  totalResults: number
  results: Article[]
}
