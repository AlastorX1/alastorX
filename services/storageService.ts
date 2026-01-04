
import { Product } from '../types';

const STORAGE_KEY = 'nostock_db_v1';

export const StorageService = {
  getProducts: (): Product[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse database", e);
      return [];
    }
  },

  saveProducts: (products: Product[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  },

  addProduct: (product: Product): Product[] => {
    const products = StorageService.getProducts();
    const updated = [product, ...products];
    StorageService.saveProducts(updated);
    return updated;
  },

  updateProduct: (updatedProduct: Product): Product[] => {
    const products = StorageService.getProducts();
    const updated = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    StorageService.saveProducts(updated);
    return updated;
  },

  removeProduct: (id: string): Product[] => {
    const products = StorageService.getProducts();
    const updated = products.filter(p => p.id !== id);
    StorageService.saveProducts(updated);
    return updated;
  }
};
