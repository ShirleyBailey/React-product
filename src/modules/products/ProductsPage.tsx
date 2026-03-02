import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { fetchProducts } from './api';
import type { Product, ProductSortField, SortOrder } from './types';
import { AddProductModal } from './components/AddProductModal';
import { Toast } from './components/Toast';
import { LoaderBar } from './components/LoaderBar';
import { ProductTable } from './components/ProductTable';

export const ProductsPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<ProductSortField>('title');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;
    const controller = new AbortController();

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchProducts(searchQuery);
        if (!isCancelled) {
          setProducts(data.products);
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

    const debounceId = window.setTimeout(load, 400);

    return () => {
      isCancelled = true;
      controller.abort();
      window.clearTimeout(debounceId);
    };
  }, [searchQuery]);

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

  const handleToastClose = () => {
    setToastMessage(null);
  };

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
                placeholder="Поиск товара"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </div>
            <button type="button" className="primary-button" onClick={() => setIsAddModalOpen(true)}>
              Добавить
            </button>
          </div>

          {error && <div className="card-error">{error}</div>}

          <ProductTable
            products={sortedProducts}
            sortField={sortField}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
          />
        </section>
      </main>

      {isAddModalOpen && (
        <AddProductModal
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleProductAdded}
          nextId={products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1}
        />
      )}

      {toastMessage && <Toast message={toastMessage} onClose={handleToastClose} />}
    </div>
  );
};

