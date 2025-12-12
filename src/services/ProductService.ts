// Product Service - Business logic untuk produk
// NAUFAL AULIA PRATAMA - H1D023046

import localforage from 'localforage';
import { Product } from '../models/Product';

class ProductService {
  private readonly STORAGE_KEY = 'products';

  // Initialize database dengan sample products
  async init(): Promise<void> {
    const existingProducts = await this.getAllProducts();
    if (existingProducts.length === 0) {
      await this.addSampleProducts();
    }
  }

  // Get all products
  async getAllProducts(): Promise<Product[]> {
    try {
      const products = await localforage.getItem<Product[]>(this.STORAGE_KEY);
      return products || [];
    } catch (error) {
      console.error('Error getting products:', error);
      return [];
    }
  }

  // Get product by ID
  async getProductById(id: string): Promise<Product | null> {
    const products = await this.getAllProducts();
    return products.find((p) => p.id === id) || null;
  }

  // Add sample products (12 produk jus)
  private async addSampleProducts(): Promise<void> {
    const sampleProducts: Product[] = [
      // === JUS SERIES ===
      {
        id: 'J001',
        name: 'Jus Jeruk',
        price: 8000,
        image: '/assets/images/jusjeruk.jpg',
        stock: 20,
        description: 'Jus jeruk segar 100% tanpa gula tambahan',
      },
      {
        id: 'J002',
        name: 'Jus Jambu',
        price: 8000,
        image: '/assets/images/jusjambu.jpg',
        stock: 20,
        description: 'Jus jambu merah segar kaya vitamin C',
      },
      {
        id: 'J003',
        name: 'Jus Alpukat',
        price: 10000,
        image: '/assets/images/jusalpukat.jpg',
        stock: 18,
        description: 'Jus alpukat kental dan creamy',
      },
      {
        id: 'J004',
        name: 'Jus Stroberi',
        price: 12000,
        image: '/assets/images/jusstroberi.jpg',
        stock: 15,
        description: 'Jus stroberi segar asam manis',
      },

      // === MILKSHAKE SERIES ===
      {
        id: 'M001',
        name: 'Milkshake Orange',
        price: 12000,
        image: '/assets/images/milkshakeorange.webp',
        stock: 15,
        description: 'Milkshake jeruk dengan susu segar',
      },
      {
        id: 'M002',
        name: 'Milkshake Guava',
        price: 12000,
        image: '/assets/images/milkshakeguava.webp',
        stock: 12,
        description: 'Milkshake jambu biji creamy dan lembut',
      },
      {
        id: 'M003',
        name: 'Milkshake Avocado',
        price: 15000,
        image: '/assets/images/milkshakeavocado.jpg',
        stock: 12,
        description: 'Milkshake alpukat premium dengan susu',
      },
      {
        id: 'M004',
        name: 'Milkshake Strawberry',
        price: 15000,
        image: '/assets/images/milkshakestrawberry.jpg',
        stock: 10,
        description: 'Milkshake stroberi manis dan creamy',
      },

      // === SMOOTHIES SERIES ===
      {
        id: 'S001',
        name: 'Smoothies Orange',
        price: 15000,
        image: "/assets/images/smoothiesorange'.jpg",
        stock: 10,
        description: 'Smoothies jeruk dengan yogurt',
      },
      {
        id: 'S002',
        name: 'Smoothies Guava',
        price: 15000,
        image: '/assets/images/smoothiesguava.jpg',
        stock: 10,
        description: 'Smoothies jambu merah dengan yogurt',
      },
      {
        id: 'S003',
        name: 'Smoothies Avocado',
        price: 18000,
        image: '/assets/images/smoothiesavocado.jpg',
        stock: 8,
        description: 'Smoothies alpukat premium dengan yogurt',
      },
      {
        id: 'S004',
        name: 'Smoothies Strawberry',
        price: 18000,
        image: '/assets/images/smoothiesstrawberry.jpg',
        stock: 8,
        description: 'Smoothies stroberi segar dengan yogurt',
      },
    ];

    await localforage.setItem(this.STORAGE_KEY, sampleProducts);
  }

  // Update product stock
  async updateProductStock(productId: string, newStock: number): Promise<void> {
    const products = await this.getAllProducts();
    const index = products.findIndex((p) => p.id === productId);
    if (index !== -1) {
      products[index].stock = newStock;
      await localforage.setItem(this.STORAGE_KEY, products);
    }
  }

  // Reset products (clear and reload)
  async resetProducts(): Promise<void> {
    await localforage.removeItem(this.STORAGE_KEY);
    await this.addSampleProducts();
  }
}

export default new ProductService();
