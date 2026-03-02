import React from 'react';
import type { Product, ProductSortField, SortOrder } from '../types';

interface ProductTableProps {
  products: Product[];
  sortField: ProductSortField;
  sortOrder: SortOrder;
  onSortChange: (field: ProductSortField) => void;
}

const getSortLabel = (active: boolean, order: SortOrder) => {
  if (!active) return '';
  return order === 'asc' ? '▲' : '▼';
};

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  sortField,
  sortOrder,
  onSortChange
}) => {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th className="table-cell-checkbox">
              <input type="checkbox" aria-label="Выбрать все товары" />
            </th>
            <th>
              <button
                type="button"
                className="table-sort-button"
                onClick={() => onSortChange('title')}
              >
                Наименование
                <span className="table-sort-indicator">
                  {getSortLabel(sortField === 'title', sortOrder)}
                </span>
              </button>
            </th>
            <th>Вендор</th>
            <th>Артикул</th>
            <th>
              <button
                type="button"
                className="table-sort-button"
                onClick={() => onSortChange('rating')}
              >
                Рейтинг
                <span className="table-sort-indicator">
                  {getSortLabel(sortField === 'rating', sortOrder)}
                </span>
              </button>
            </th>
            <th>
              <button
                type="button"
                className="table-sort-button"
                onClick={() => onSortChange('price')}
              >
                Цена
                <span className="table-sort-indicator">
                  {getSortLabel(sortField === 'price', sortOrder)}
                </span>
              </button>
            </th>
            <th className="table-cell-actions" aria-hidden="true">
              &nbsp;
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="table-cell-checkbox">
                <input type="checkbox" aria-label={`Выбрать товар ${product.title}`} />
              </td>
              <td>{product.title}</td>
              <td>{product.brand ?? '—'}</td>
              <td>{product.sku ?? '—'}</td>
              <td>
                <span className={product.rating < 3 ? 'rating rating-low' : 'rating'}>
                  {product.rating.toFixed(1)}
                </span>
              </td>
              <td>
                <span className="price">{product.price.toFixed(2)} $</span>
              </td>
              <td className="table-cell-actions">
                <button type="button" className="icon-button" aria-label="Действия с товаром">
                  ⋮
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {products.length === 0 && (
        <div className="table-empty">По вашему запросу товары не найдены.</div>
      )}
    </div>
  );
};

