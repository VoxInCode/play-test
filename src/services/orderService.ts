import { orders } from "./mockData";
import type { Order } from "./mockData";
import { productService } from "./productService";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const orderService = {
  // Obtener todas las órdenes
  async getOrders(): Promise<Order[]> {
    await delay(300);
    return [...orders];
  },

  // Obtener órdenes por usuario
  async getOrdersByUserId(userId: number): Promise<Order[]> {
    await delay(300);
    return orders.filter((order) => order.userId === userId);
  },

  // Crear nueva orden
  async createOrder(
    orderData: Omit<Order, "id" | "date" | "status">
  ): Promise<Order | null> {
    await delay(400);

    // Verificar stock
    const product = await productService.getProductById(orderData.productId);
    if (!product || product.stock < orderData.quantity) {
      return null;
    }

    const newOrder: Order = {
      id: orders.length + 1,
      ...orderData,
      status: "pending",
      date: new Date().toISOString().split("T")[0],
    };

    orders.push(newOrder);

    // Actualizar stock
    await productService.updateStock(
      orderData.productId,
      product.stock - orderData.quantity
    );

    return newOrder;
  },

  // Actualizar estado de orden
  async updateOrderStatus(
    id: number,
    status: Order["status"]
  ): Promise<Order | null> {
    await delay(300);
    const index = orders.findIndex((order) => order.id === id);
    if (index === -1) return null;

    orders[index].status = status;
    return orders[index];
  },

  // Cancelar orden
  async cancelOrder(id: number): Promise<boolean> {
    await delay(300);
    const order = await this.updateOrderStatus(id, "cancelled");
    return order !== null;
  },
};
