import { useEffect, useState } from 'react'
import { fetchTopHeadlines, searchNews } from '../api/newsApi'
import { Article } from '../types/news'

export const useNews = (category: string) => {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(false)

  const loadNews = async (query?: string) => {
    if (loading) return

    setLoading(true)

    try {
      const data = query
        ? await searchNews(query, 1)
        : await fetchTopHeadlines(category, 1)

      setArticles(data.results)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNews()
  }, [category])

  const search = (query: string) => {
    loadNews(query)
  }

  return {
    articles,
    loading,
    hasMore,
    loadMore: () => {},
    refresh: () => loadNews(),
    search,
  }
}
