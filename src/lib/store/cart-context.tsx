'use client';

import React, { createContext, useReducer, useContext, useEffect } from 'react';
import { Cart, CartItem } from '../types';
import { Product, ProductVariant } from '../types/product';

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; variant: ProductVariant; quantity: number }
  | { type: 'REMOVE_ITEM'; itemId: string }
  | { type: 'UPDATE_QUANTITY'; itemId: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; items: CartItem[] };

interface CartContextValue {
  cart: Cart;
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'vidra-cart';

function computeCart(items: CartItem[]): Cart {
  return {
    items,
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    subtotal: items.reduce((sum, i) => sum + i.variant.price * i.quantity, 0),
  };
}

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find(
        (i) => i.product.id === action.product.id && i.variant.id === action.variant.id
      );
      if (existing) {
        return state.map((i) =>
          i.id === existing.id ? { ...i, quantity: i.quantity + action.quantity } : i
        );
      }
      const newItem: CartItem = {
        id: `${action.product.id}-${action.variant.id}-${Date.now()}`,
        product: action.product,
        variant: action.variant,
        quantity: action.quantity,
      };
      return [...state, newItem];
    }
    case 'REMOVE_ITEM':
      return state.filter((i) => i.id !== action.itemId);
    case 'UPDATE_QUANTITY':
      if (action.quantity <= 0) return state.filter((i) => i.id !== action.itemId);
      return state.map((i) =>
        i.id === action.itemId ? { ...i, quantity: action.quantity } : i
      );
    case 'CLEAR_CART':
      return [];
    case 'HYDRATE':
      return action.items;
    default:
      return state;
  }
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CartItem[];
        dispatch({ type: 'HYDRATE', items: parsed });
      }
    } catch {
      // ignore
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem = (product: Product, variant: ProductVariant, quantity = 1) =>
    dispatch({ type: 'ADD_ITEM', product, variant, quantity });

  const removeItem = (itemId: string) =>
    dispatch({ type: 'REMOVE_ITEM', itemId });

  const updateQuantity = (itemId: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QUANTITY', itemId, quantity });

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{ cart: computeCart(items), addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used within CartProvider');
  return ctx;
}
