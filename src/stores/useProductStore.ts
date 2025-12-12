// Product Store - State management untuk products (seperti ProductViewModel di Flutter)
// NAUFAL AULIA PRATAMA - H1D023046

import { create } from 'zustand';
import { Product } from '../models/Product';
import ProductService from '../services/ProductService';

interface ProductStore {
  products: Product[];
  isLoading: boolean;
  init: () => Promise<void>;
  refreshProducts: () => Promise<void>;
  resetProducts: () => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  isLoading: false,

  init: async () => {
    set({ isLoading: true });
    await ProductService.init();
    const products = await ProductService.getAllProducts();
    set({ products, isLoading: false });
  },

  refreshProducts: async () => {
    const products = await ProductService.getAllProducts();
    set({ products });
  },

  resetProducts: async () => {
    set({ isLoading: true });
    await ProductService.resetProducts();
    const products = await ProductService.getAllProducts();
    set({ products, isLoading: false });
  },
}));
