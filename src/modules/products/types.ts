export interface Product {
  id: number;
  title: string;
  description?: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock?: number;
  brand?: string;
  category?: string;
  sku?: string;
}

export type ProductSortField = 'title' | 'price' | 'rating';

export type SortOrder = 'asc' | 'desc';

