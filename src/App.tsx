import { useState } from "react";
import "./App.css";
import UserList from "./components/UserList";
import ProductList from "./components/ProductList";
import UserForm from "./components/UserForm";
import OrderForm from "./components/OrderForm";
import LoginForm from "./components/LoginForm";

type View =
  | "home"
  | "users"
  | "products"
  | "user-form"
  | "order-form"
  | "login";

function App() {
  const [currentView, setCurrentView] = useState<View>("home");

  const renderView = () => {
    switch (currentView) {
      case "users":
        return <UserList />;
      case "products":
        return <ProductList />;
      case "user-form":
        return <UserForm />;
      case "order-form":
        return <OrderForm />;
      case "login":
        return <LoginForm />;
      default:
        return (
          <div className="home" data-testid="home-view">
            <h3>Proyecto de Ejemplo - Playwright Testing Example</h3>
            <p>
              Esta es una aplicación de demostración para aprender testing con
              Playwright.
            </p>

            <div className="features">
              <h2>Características disponibles:</h2>
              <ul>
                <li>✅ Gestión de Usuarios</li>
                <li>✅ Catálogo de Productos</li>
                <li>✅ Formularios con Validación</li>
                <li>✅ Sistema de Órdenes</li>
                <li>✅ Autenticación Simulada</li>
              </ul>
            </div>

            <div className="instructions">
              <h3>Selecciona una sección del menú para comenzar</h3>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app">
      <nav className="navbar" data-testid="navbar">
        <div className="nav-brand">
          <h1>Playwright Example</h1>
        </div>
        <ul className="nav-menu">
          <li>
            <button
              onClick={() => setCurrentView("home")}
              className={currentView === "home" ? "active" : ""}
              data-testid="nav-home"
            >
              Inicio
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentView("login")}
              className={currentView === "login" ? "active" : ""}
              data-testid="nav-login"
            >
              Login
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentView("users")}
              className={currentView === "users" ? "active" : ""}
              data-testid="nav-users"
            >
              Usuarios
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentView("products")}
              className={currentView === "products" ? "active" : ""}
              data-testid="nav-products"
            >
              Productos
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentView("user-form")}
              className={currentView === "user-form" ? "active" : ""}
              data-testid="nav-user-form"
            >
              Nuevo Usuario
            </button>
          </li>
          <li>
            <button
              onClick={() => setCurrentView("order-form")}
              className={currentView === "order-form" ? "active" : ""}
              data-testid="nav-order-form"
            >
              Nueva Orden
            </button>
          </li>
        </ul>
      </nav>

      <main className="main-content">{renderView()}</main>

      <footer className="footer" data-testid="footer">
        <p>Proyecto de ejemplo para testing con Playwright</p>
      </footer>
    </div>
  );
}

export default App;
