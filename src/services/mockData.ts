// Mock de datos para simular una API
export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface Order {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
  total: number;
  status: "pending" | "completed" | "cancelled";
  date: string;
}

// Base de datos simulada
export const users: User[] = [
  { id: 1, name: "Juan Pérez", email: "juan@example.com", role: "admin" },
  { id: 2, name: "María García", email: "maria@example.com", role: "user" },
  { id: 3, name: "Carlos López", email: "carlos@example.com", role: "user" },
  { id: 4, name: "Ana Martínez", email: "ana@example.com", role: "user" },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Laptop HP",
    price: 899.99,
    stock: 15,
    category: "Electrónica",
  },
  {
    id: 2,
    name: "Mouse Logitech",
    price: 29.99,
    stock: 50,
    category: "Accesorios",
  },
  {
    id: 3,
    name: "Teclado Mecánico",
    price: 79.99,
    stock: 30,
    category: "Accesorios",
  },
  {
    id: 4,
    name: 'Monitor LG 24"',
    price: 199.99,
    stock: 20,
    category: "Electrónica",
  },
  { id: 5, name: "Webcam HD", price: 49.99, stock: 25, category: "Accesorios" },
];

export const orders: Order[] = [
  {
    id: 1,
    userId: 2,
    productId: 1,
    quantity: 1,
    total: 899.99,
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: 2,
    userId: 3,
    productId: 2,
    quantity: 2,
    total: 59.98,
    status: "completed",
    date: "2024-01-16",
  },
  {
    id: 3,
    userId: 2,
    productId: 4,
    quantity: 1,
    total: 199.99,
    status: "pending",
    date: "2024-01-17",
  },
];
