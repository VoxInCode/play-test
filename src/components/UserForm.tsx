import { useState } from "react";
import type { FormEvent } from "react";
import { userService } from "../services/userService";

export default function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "user",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    } else if (formData.name.length < 3) {
      newErrors.name = "El nombre debe tener al menos 3 caracteres";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus("idle");

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await userService.createUser(formData);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", role: "user" });
      setErrors({});
    } catch (error) {
      setSubmitStatus("error");
      console.error("Error creating user:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="user-form" data-testid="user-form">
      <h2>Crear Nuevo Usuario</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nombre:</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            data-testid="name-input"
            className={errors.name ? "error" : ""}
          />
          {errors.name && (
            <span className="error-message" data-testid="name-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            data-testid="email-input"
            className={errors.email ? "error" : ""}
          />
          {errors.email && (
            <span className="error-message" data-testid="email-error">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="role">Rol:</label>
          <select
            id="role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            data-testid="role-select"
          >
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          data-testid="submit-button"
        >
          {isSubmitting ? "Guardando..." : "Crear Usuario"}
        </button>
      </form>

      {submitStatus === "success" && (
        <div className="success-message" data-testid="success-message">
          ¡Usuario creado exitosamente!
        </div>
      )}

      {submitStatus === "error" && (
        <div className="error-message" data-testid="error-message">
          Error al crear el usuario. Intenta nuevamente.
        </div>
      )}
    </div>
  );
}
