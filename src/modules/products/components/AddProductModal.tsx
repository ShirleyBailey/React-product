import React, { FormEvent, useState } from 'react';
import type { Product } from '../types';

interface AddProductModalProps {
  nextId: number;
  onClose: () => void;
  onSubmit: (product: Product) => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({ nextId, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [vendor, setVendor] = useState('');
  const [sku, setSku] = useState('');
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

    const newProduct: Product = {
      id: nextId,
      title: title.trim(),
      price: parsedPrice,
      brand: vendor.trim(),
      sku: sku.trim(),
      rating: 5
    };

    onSubmit(newProduct);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <header className="modal-header">
          <h2>Добавить товар</h2>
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
              placeholder="0.00"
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
              Добавить
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};

