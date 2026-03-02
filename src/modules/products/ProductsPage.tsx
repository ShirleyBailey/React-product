import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { fetchProducts } from './api';
import type { Product, ProductSortField, SortOrder } from './types';
import { AddProductModal } from './components/AddProductModal';
import { Toast } from './components/Toast';
import { LoaderBar } from './components/LoaderBar';
import { ProductTable } from './components/ProductTable';

const PAGE_SIZE = 20;

export const ProductsPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<ProductSortField>('title');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchProducts({ query: searchQuery, page, pageSize: PAGE_SIZE });
        if (!isCancelled) {
          setProducts(data.products);
          setTotal(data.total);
        }
      } catch (e) {
        if (!isCancelled) {
          const message = e instanceof Error ? e.message : 'Ошибка при загрузке товаров.';
          setError(message);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    const debounceId = window.setTimeout(load, 300);

    return () => {
      isCancelled = true;
      window.clearTimeout(debounceId);
    };
  }, [searchQuery, page]);

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      const direction = sortOrder === 'asc' ? 1 : -1;
      let aValue: string | number = '';
      let bValue: string | number = '';

      if (sortField === 'title') {
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
      } else if (sortField === 'price') {
        aValue = a.price;
        bValue = b.price;
      } else if (sortField === 'rating') {
        aValue = a.rating;
        bValue = b.rating;
      }

      if (aValue < bValue) return -1 * direction;
      if (aValue > bValue) return 1 * direction;
      return 0;
    });
  }, [products, sortField, sortOrder]);

  const pageCount = useMemo(
    () => (total > 0 ? Math.max(1, Math.ceil(total / PAGE_SIZE)) : 1),
    [total]
  );

  const handleSortChange = (field: ProductSortField) => {
    setSortField((currentField) => {
      if (currentField === field) {
        setSortOrder((currentOrder) => (currentOrder === 'asc' ? 'desc' : 'asc'));
        return currentField;
      }
      setSortOrder('asc');
      return field;
    });
  };

  const handleProductAdded = (product: Product) => {
    setProducts((current) => [product, ...current]);
    setToastMessage('Товар успешно добавлен');
    setIsAddModalOpen(false);
  };

  const handleProductUpdated = (product: Product) => {
    setProducts((current) => current.map((p) => (p.id === product.id ? product : p)));
    setToastMessage('Товар обновлён');
    setEditingProduct(null);
  };

  const handleToastClose = () => {
    setToastMessage(null);
  };

  const handleSearchChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > pageCount || newPage === page) return;
    setPage(newPage);
  };

  const from = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const to = total === 0 ? 0 : Math.min(page * PAGE_SIZE, total);

  return (
    <div className="page">
      <header className="top-bar">
        <div className="top-bar-left">
          <span className="top-bar-logo" aria-hidden="true">
            <span className="top-bar-logo-icon" />
          </span>
          <span className="top-bar-title">Товары</span>
        </div>
        <div className="top-bar-right">
          {user && <span className="top-bar-user">{user.firstName ?? user.username}</span>}
          <button type="button" className="ghost-button" onClick={logout}>
            Выйти
          </button>
        </div>
      </header>

      <main className="content">
        <section className="card">
          {isLoading && <LoaderBar />}
          <div className="card-header">
            <div className="search-wrapper">
              <input
                type="search"
                className="search-input"
                placeholder="Найти"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
            <button type="button" className="primary-button" onClick={() => setIsAddModalOpen(true)}>
              Добавить
            </button>
          </div>

          <div className="card-subtitle">Все позиции</div>

          {error && <div className="card-error">{error}</div>}

          <ProductTable
            products={sortedProducts}
            sortField={sortField}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
            onEdit={setEditingProduct}
          />

          <div className="card-footer">
            <div className="pagination-info">
              {total > 0 ? (
                <span>
                  Показано {from}-{to} из {total}
                </span>
              ) : (
                <span>Нет данных для отображения</span>
              )}
            </div>
            <div className="pagination-controls">
              <button
                type="button"
                className="pagination-button"
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
              >
                ‹
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  className={
                    pageNumber === page ? 'pagination-button pagination-button-active' : 'pagination-button'
                  }
                  onClick={() => handlePageChange(pageNumber)}
                >
                  {pageNumber}
                </button>
              ))}
              <button
                type="button"
                className="pagination-button"
                onClick={() => handlePageChange(page + 1)}
                disabled={page === pageCount}
              >
                ›
              </button>
            </div>
          </div>
        </section>
      </main>

      {isAddModalOpen && (
        <AddProductModal
          mode="add"
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleProductAdded}
          nextId={products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1}
        />
      )}

      {editingProduct && (
        <AddProductModal
          mode="edit"
          initialProduct={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSubmit={handleProductUpdated}
        />
      )}

      {toastMessage && <Toast message={toastMessage} onClose={handleToastClose} />}
    </div>
  );
};

