import type { Product } from './types';

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const BASE_URL = 'https://dummyjson.com';

export interface FetchProductsParams {
  query: string;
  page: number;
  pageSize: number;
}

export const fetchProducts = async (params: FetchProductsParams): Promise<ProductsResponse> => {
  const trimmed = params.query.trim();
  const skip = (params.page - 1) * params.pageSize;

  const url =
    trimmed.length > 0
      ? `${BASE_URL}/products/search?q=${encodeURIComponent(
          trimmed
        )}&limit=${params.pageSize}&skip=${skip}`
      : `${BASE_URL}/products?limit=${params.pageSize}&skip=${skip}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Не удалось загрузить товары.');
  }

  const data = (await response.json()) as ProductsResponse;
  return data;
};

