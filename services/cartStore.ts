
import { useState, useEffect, useCallback } from 'react';
import { CartItem, Product } from '../types';
import { priceLessTax } from '../lib/money';

const STORAGE_KEY = 'mobdeals_cart_v1';

export const useCart = () => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  const saveToStorage = (newItems: CartItem[]) => {
    setItems(newItems);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
  };

  const addItem = (product: Product) => {
    const existing = items.find(i => i.id === product.id);
    let newItems;
    if (existing) {
      newItems = items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
    } else {
      newItems = [...items, { ...product, quantity: 1 }];
    }
    saveToStorage(newItems);
    setIsDrawerOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    const newItems = items.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveToStorage(newItems);
  };

  const removeItem = (id: string) => {
    const newItems = items.filter(item => item.id !== id);
    saveToStorage(newItems);
  };

  const clearCart = () => saveToStorage([]);

  const subtotal = items.reduce((sum, item) => sum + (priceLessTax(item.sale_price_kes) * item.quantity), 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    subtotal,
    totalCount,
    isDrawerOpen,
    setIsDrawerOpen
  };
};
