// Cart Store - State management untuk shopping cart (seperti CartViewModel di Flutter)
// NAUFAL AULIA PRATAMA - H1D023046

import { create } from 'zustand';
import { CartItem, createCartItemFromProduct } from '../models/CartItem';
import CartService from '../services/CartService';

interface CartStore {
  cartItems: CartItem[];
  totalPrice: number;
  totalItems: number;
  loadCart: () => Promise<void>;
  addToCart: (product: any) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  increaseQuantity: (productId: string) => Promise<void>;
  decreaseQuantity: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  isInCart: (productId: string) => boolean;
  getCartItem: (productId: string) => CartItem | null;
}

export const useCartStore = create<CartStore>((set, get) => ({
  cartItems: [],
  totalPrice: 0,
  totalItems: 0,

  loadCart: async () => {
    const items = await CartService.getCartItems();
    const totalPrice = await CartService.getTotalPrice();
    const totalItems = await CartService.getTotalItemsCount();
    set({ cartItems: items, totalPrice, totalItems });
  },

  addToCart: async (product: any) => {
    const cartItem = createCartItemFromProduct(product, 1);
    await CartService.addToCart(cartItem);
    await get().loadCart();
  },

  removeFromCart: async (productId: string) => {
    await CartService.removeFromCart(productId);
    await get().loadCart();
  },

  increaseQuantity: async (productId: string) => {
    const item = get().cartItems.find((i) => i.productId === productId);
    if (item) {
      await CartService.updateQuantity(productId, item.quantity + 1);
      await get().loadCart();
    }
  },

  decreaseQuantity: async (productId: string) => {
    const item = get().cartItems.find((i) => i.productId === productId);
    if (item) {
      await CartService.updateQuantity(productId, item.quantity - 1);
      await get().loadCart();
    }
  },

  clearCart: async () => {
    await CartService.clearCart();
    await get().loadCart();
  },

  isInCart: (productId: string) => {
    return get().cartItems.some((i) => i.productId === productId);
  },

  getCartItem: (productId: string) => {
    return get().cartItems.find((i) => i.productId === productId) || null;
  },
}));
