import { useState } from "react";
import type { FormEvent } from "react";

export default function LoginForm() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simular autenticación
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Credenciales de prueba
    if (
      credentials.email === "test@example.com" &&
      credentials.password === "password123"
    ) {
      setIsLoggedIn(true);
      setCredentials({ email: "", password: "" });
    } else {
      setError("Credenciales inválidas");
    }
    setIsLoading(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setError("");
  };

  if (isLoggedIn) {
    return (
      <div className="login-success" data-testid="login-success">
        <h2>¡Bienvenido!</h2>
        <p>Has iniciado sesión correctamente</p>
        <button onClick={handleLogout} data-testid="logout-button">
          Cerrar Sesión
        </button>
      </div>
    );
  }

  return (
    <div className="login-form" data-testid="login-form">
      <h2>Iniciar Sesión</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={credentials.email}
            onChange={(e) =>
              setCredentials({ ...credentials, email: e.target.value })
            }
            data-testid="login-email"
            required
            placeholder="test@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            value={credentials.password}
            onChange={(e) =>
              setCredentials({ ...credentials, password: e.target.value })
            }
            data-testid="login-password"
            required
            placeholder="password123"
          />
        </div>

        {error && (
          <div className="error-message" data-testid="login-error">
            {error}
          </div>
        )}

        <button type="submit" disabled={isLoading} data-testid="login-submit">
          {isLoading ? "Iniciando..." : "Iniciar Sesión"}
        </button>
      </form>

      <div className="hint" data-testid="login-hint">
        <small>Usuario de prueba: test@example.com / password123</small>
      </div>
    </div>
  );
}
