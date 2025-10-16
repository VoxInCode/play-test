import { useState, useEffect } from "react";
import { productService } from "../services/productService";
import type { Product } from "../services/mockData";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (searchTerm.trim()) {
      const results = await productService.searchProducts(searchTerm);
      setProducts(results);
    } else {
      loadProducts();
    }
  };

  const handleCategoryFilter = async (category: string) => {
    setSelectedCategory(category);
    if (category === "all") {
      loadProducts();
    } else {
      const filtered = await productService.getProductsByCategory(category);
      setProducts(filtered);
    }
  };

  const categories = ["all", "Electrónica", "Accesorios"];

  if (loading) {
    return <div data-testid="loading">Cargando productos...</div>;
  }

  return (
    <div className="product-list" data-testid="product-list">
      <h2>Catálogo de Productos</h2>

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            data-testid="search-input"
          />
          <button onClick={handleSearch} data-testid="search-button">
            Buscar
          </button>
        </div>

        <div className="category-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryFilter(cat)}
              className={selectedCategory === cat ? "active" : ""}
              data-testid={`category-${cat}`}
            >
              {cat === "all" ? "Todos" : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {products.length === 0 ? (
          <p data-testid="no-products">No se encontraron productos</p>
        ) : (
          products.map((product) => (
            <div
              key={product.id}
              className="product-card"
              data-testid={`product-${product.id}`}
            >
              <h3>{product.name}</h3>
              <p className="category">{product.category}</p>
              <p className="price" data-testid={`price-${product.id}`}>
                ${product.price.toFixed(2)}
              </p>
              <p className="stock" data-testid={`stock-${product.id}`}>
                Stock: {product.stock}
              </p>
              <button
                disabled={product.stock === 0}
                data-testid={`add-to-cart-${product.id}`}
              >
                {product.stock === 0 ? "Sin Stock" : "Agregar al Carrito"}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
