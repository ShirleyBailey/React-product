import type { Product } from './types';

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const BASE_URL = 'https://dummyjson.com';

export const fetchProducts = async (query: string): Promise<ProductsResponse> => {
  const trimmed = query.trim();
  const url =
    trimmed.length > 0
      ? `${BASE_URL}/products/search?q=${encodeURIComponent(trimmed)}&limit=20`
      : `${BASE_URL}/products?limit=20`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Не удалось загрузить товары.');
  }

  const data = (await response.json()) as ProductsResponse;
  return data;
};

