import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { orderService } from "../services/orderService";
import { productService } from "../services/productService";
import { userService } from "../services/userService";
import type { Product, User } from "../services/mockData";

export default function OrderForm() {
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState({
    userId: "",
    productId: "",
    quantity: 1,
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error" | "stock-error"
  >("idle");

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (formData.productId) {
      const product = products.find((p) => p.id === Number(formData.productId));
      setSelectedProduct(product || null);
      if (product) {
        setTotalPrice(product.price * formData.quantity);
      }
    }
  }, [formData.productId, formData.quantity, products]);

  const loadData = async () => {
    const [usersData, productsData] = await Promise.all([
      userService.getUsers(),
      productService.getProducts(),
    ]);
    setUsers(usersData);
    setProducts(productsData);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus("idle");

    if (!formData.userId || !formData.productId) {
      return;
    }

    const order = await orderService.createOrder({
      userId: Number(formData.userId),
      productId: Number(formData.productId),
      quantity: formData.quantity,
      total: totalPrice,
    });

    if (order) {
      setSubmitStatus("success");
      setFormData({ userId: "", productId: "", quantity: 1 });
      setSelectedProduct(null);
      setTotalPrice(0);
      loadData(); // Recargar para actualizar stock
    } else {
      setSubmitStatus("stock-error");
    }
  };

  return (
    <div className="order-form" data-testid="order-form">
      <h2>Crear Nueva Orden</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="user">Usuario:</label>
          <select
            id="user"
            value={formData.userId}
            onChange={(e) =>
              setFormData({ ...formData, userId: e.target.value })
            }
            data-testid="user-select"
            required
          >
            <option value="">Seleccionar usuario</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="product">Producto:</label>
          <select
            id="product"
            value={formData.productId}
            onChange={(e) =>
              setFormData({ ...formData, productId: e.target.value })
            }
            data-testid="product-select"
            required
          >
            <option value="">Seleccionar producto</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} - ${product.price} (Stock: {product.stock})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Cantidad:</label>
          <input
            type="number"
            id="quantity"
            min="1"
            max={selectedProduct?.stock || 100}
            value={formData.quantity}
            onChange={(e) =>
              setFormData({ ...formData, quantity: Number(e.target.value) })
            }
            data-testid="quantity-input"
            required
          />
          {selectedProduct && (
            <span className="stock-info" data-testid="stock-info">
              Stock disponible: {selectedProduct.stock}
            </span>
          )}
        </div>

        {totalPrice > 0 && (
          <div className="total-price" data-testid="total-price">
            <strong>Total: ${totalPrice.toFixed(2)}</strong>
          </div>
        )}

        <button
          type="submit"
          data-testid="submit-order-button"
          disabled={!formData.userId || !formData.productId}
        >
          Crear Orden
        </button>
      </form>

      {submitStatus === "success" && (
        <div className="success-message" data-testid="success-message">
          ¡Orden creada exitosamente!
        </div>
      )}

      {submitStatus === "stock-error" && (
        <div className="error-message" data-testid="stock-error-message">
          Stock insuficiente para este producto.
        </div>
      )}
    </div>
  );
}
