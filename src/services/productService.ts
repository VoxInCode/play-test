import { products } from "./mockData";
import type { Product } from "./mockData";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const productService = {
  // Obtener todos los productos
  async getProducts(): Promise<Product[]> {
    await delay(300);
    return [...products];
  },

  // Obtener producto por ID
  async getProductById(id: number): Promise<Product | undefined> {
    await delay(200);
    return products.find((product) => product.id === id);
  },

  // Filtrar productos por categoría
  async getProductsByCategory(category: string): Promise<Product[]> {
    await delay(300);
    return products.filter((product) => product.category === category);
  },

  // Buscar productos por nombre
  async searchProducts(query: string): Promise<Product[]> {
    await delay(300);
    return products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
  },

  // Actualizar stock
  async updateStock(id: number, newStock: number): Promise<Product | null> {
    await delay(300);
    const index = products.findIndex((product) => product.id === id);
    if (index === -1) return null;

    products[index].stock = newStock;
    return products[index];
  },
};
