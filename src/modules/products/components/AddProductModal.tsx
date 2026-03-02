import React, { FormEvent, useState } from 'react';
import type { Product } from '../types';

interface AddProductModalProps {
  mode: 'add' | 'edit';
  nextId?: number;
  initialProduct?: Product;
  onClose: () => void;
  onSubmit: (product: Product) => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({
  mode,
  nextId,
  initialProduct,
  onClose,
  onSubmit
}) => {
  const [title, setTitle] = useState(initialProduct?.title ?? '');
  const [price, setPrice] = useState(
    initialProduct ? String(initialProduct.price).replace('.', ',') : ''
  );
  const [vendor, setVendor] = useState(initialProduct?.brand ?? '');
  const [sku, setSku] = useState(initialProduct?.sku ?? '');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!title.trim() || !price.trim() || !vendor.trim() || !sku.trim()) {
      setError('Пожалуйста, заполните все поля.');
      return;
    }

    const parsedPrice = Number(price.replace(',', '.'));

    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Введите корректную цену больше нуля.');
      return;
    }

    const baseProduct: Product = initialProduct ?? {
      id: nextId ?? Date.now(),
      title: '',
      price: parsedPrice,
      rating: 5
    };

    const newProduct: Product = {
      ...baseProduct,
      title: title.trim(),
      price: parsedPrice,
      brand: vendor.trim(),
      sku: sku.trim()
    };

    onSubmit(newProduct);
  };

  const isEdit = mode === 'edit';

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <header className="modal-header">
          <h2>{isEdit ? 'Редактировать товар' : 'Добавить товар'}</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Закрыть">
            ×
          </button>
        </header>
        <form onSubmit={handleSubmit} className="modal-body" noValidate>
          <div className="form-field">
            <label htmlFor="product-title">Наименование</label>
            <input
              id="product-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Введите наименование товара"
            />
          </div>
          <div className="form-field">
            <label htmlFor="product-price">Цена</label>
            <input
              id="product-price"
              type="number"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="0,00"
            />
          </div>
          <div className="form-field">
            <label htmlFor="product-vendor">Вендор</label>
            <input
              id="product-vendor"
              type="text"
              value={vendor}
              onChange={(event) => setVendor(event.target.value)}
              placeholder="Введите вендора"
            />
          </div>
          <div className="form-field">
            <label htmlFor="product-sku">Артикул</label>
            <input
              id="product-sku"
              type="text"
              value={sku}
              onChange={(event) => setSku(event.target.value)}
              placeholder="Введите артикул"
            />
          </div>

          {error && <div className="form-error">{error}</div>}

          <footer className="modal-footer">
            <button type="button" className="ghost-button" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="primary-button">
              {isEdit ? 'Сохранить' : 'Добавить'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};

