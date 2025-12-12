// Cart Service - Business logic untuk shopping cart
// NAUFAL AULIA PRATAMA - H1D023046

import localforage from 'localforage';
import { CartItem } from '../models/CartItem';

class CartService {
  private readonly STORAGE_KEY = 'cart';

  // Get all cart items
  async getCartItems(): Promise<CartItem[]> {
    try {
      const items = await localforage.getItem<CartItem[]>(this.STORAGE_KEY);
      return items || [];
    } catch (error) {
      console.error('Error getting cart items:', error);
      return [];
    }
  }

  // Add item to cart
  async addToCart(item: CartItem): Promise<void> {
    const items = await this.getCartItems();
    const existingIndex = items.findIndex((i) => i.productId === item.productId);

    if (existingIndex !== -1) {
      items[existingIndex].quantity += item.quantity;
    } else {
      items.push(item);
    }

    await localforage.setItem(this.STORAGE_KEY, items);
  }

  // Remove item from cart
  async removeFromCart(productId: string): Promise<void> {
    const items = await this.getCartItems();
    const filtered = items.filter((i) => i.productId !== productId);
    await localforage.setItem(this.STORAGE_KEY, filtered);
  }

  // Update quantity
  async updateQuantity(productId: string, quantity: number): Promise<void> {
    const items = await this.getCartItems();
    const index = items.findIndex((i) => i.productId === productId);

    if (index !== -1) {
      if (quantity <= 0) {
        items.splice(index, 1);
      } else {
        items[index].quantity = quantity;
      }
      await localforage.setItem(this.STORAGE_KEY, items);
    }
  }

  // Clear cart
  async clearCart(): Promise<void> {
    await localforage.removeItem(this.STORAGE_KEY);
  }

  // Get total price
  async getTotalPrice(): Promise<number> {
    const items = await this.getCartItems();
    return items.reduce((total, item) => total + item.productPrice * item.quantity, 0);
  }

  // Get total items count
  async getTotalItemsCount(): Promise<number> {
    const items = await this.getCartItems();
    return items.reduce((total, item) => total + item.quantity, 0);
  }

  // Check if product is in cart
  async isInCart(productId: string): Promise<boolean> {
    const items = await this.getCartItems();
    return items.some((i) => i.productId === productId);
  }

  // Get cart item by product ID
  async getCartItem(productId: string): Promise<CartItem | null> {
    const items = await this.getCartItems();
    return items.find((i) => i.productId === productId) || null;
  }
}

export default new CartService();
