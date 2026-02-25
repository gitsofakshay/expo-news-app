import axios from 'axios';
import { NewsResponse } from '../types/news';

const API_KEY = process.env.EXPO_PUBLIC_NEWS_API_KEY;
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL || 'https://newsdata.io/api/1';

export const fetchTopHeadlines = async (
  category: string,
  page: number
): Promise<NewsResponse> => {
  const params: any = {
    apikey: API_KEY,
    country: 'in',
    language: 'hi,en',
  };
  if (category === 'general') {
    params.category = 'top';
  } else {
    params.category = category;
  }
  const response = await axios.get(`${BASE_URL}/latest`, {
    params,
  });

  return response.data;
};

export const searchNews = async (
  query: string,
  page: number
): Promise<NewsResponse> => {
  const response = await axios.get(`${BASE_URL}/news`, {
    params: {
      apikey: API_KEY,
      q: query,
      country: 'in',
      language: 'hi,en',
    },
  });

  return response.data;
};
