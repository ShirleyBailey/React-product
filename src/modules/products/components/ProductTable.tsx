import React from 'react';
import type { Product, ProductSortField, SortOrder } from '../types';

interface ProductTableProps {
  products: Product[];
  sortField: ProductSortField;
  sortOrder: SortOrder;
  onSortChange: (field: ProductSortField) => void;
  onEdit: (product: Product) => void;
}

const getSortLabel = (active: boolean, order: SortOrder) => {
  if (!active) return '';
  return order === 'asc' ? '▲' : '▼';
};

const formatPrice = (price: number): string =>
  new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price);

export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  sortField,
  sortOrder,
  onSortChange,
  onEdit
}) => {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th className="table-cell-checkbox">
              <input type="checkbox" aria-label="Выбрать все товары" />
            </th>
            <th className="table-cell-name">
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
            <th className="table-cell-vendor">Вендор</th>
            <th className="table-cell-sku">Артикул</th>
            <th>
              <button
                type="button"
                className="table-sort-button"
                onClick={() => onSortChange('rating')}
              >
                Оценка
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
            <tr key={product.id} className="table-row">
              <td className="table-cell-checkbox">
                <div className="cell-leading">
                  <input type="checkbox" aria-label={`Выбрать товар ${product.title}`} />
                  <div className="cell-thumbnail" />
                </div>
              </td>
              <td>
                <div className="cell-main-text">{product.title}</div>
                {product.category && <div className="cell-sub-text">{product.category}</div>}
              </td>
              <td>
                <div className="cell-main-text">{product.brand ?? '—'}</div>
              </td>
              <td>
                <div className="cell-main-text">{product.sku ?? '—'}</div>
              </td>
              <td>
                <span className={product.rating < 3 ? 'rating rating-low' : 'rating'}>
                  {product.rating.toFixed(1)}/5
                </span>
              </td>
              <td>
                <span className="price">{formatPrice(product.price)} ₽</span>
              </td>
              <td className="table-cell-actions">
                <button
                  type="button"
                  className="icon-button icon-button-primary"
                  aria-label="Редактировать товар"
                  onClick={() => onEdit(product)}
                >
                  +
                </button>
                <button
                  type="button"
                  className="icon-button icon-button-ghost"
                  aria-label="Дополнительные действия"
                  onClick={() => onEdit(product)}
                >
                  …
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

