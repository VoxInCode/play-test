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

  // Debug: log errors state changes
  console.log("Current errors state:", errors);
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
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const isValidEmail = emailRegex.test(formData.email);
      console.log(`Email validation: "${formData.email}" -> ${isValidEmail}`);
      if (!isValidEmail) {
        newErrors.email = "Email inválido";
      }
    }

    console.log("Validating form with data:", formData);
    console.log("Validation errors:", newErrors);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted!");
    setSubmitStatus("idle");

    if (!validateForm()) {
      console.log("Validation failed, returning");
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
          {/* Always show the error message for debugging */}
          <span
            className="error-message"
            data-testid="email-error"
            style={{ display: errors.email ? "block" : "none" }}
          >
            {errors.email || "No error"}
          </span>
          {/* Debug: mostrar estado de errores */}
          <div
            style={{
              fontSize: "12px",
              color: "red",
              border: "1px solid red",
              padding: "4px",
              backgroundColor: "yellow",
            }}
          >
            Debug - errors.email: "{errors.email || "undefined"}" | errors:{" "}
            {JSON.stringify(errors)}
          </div>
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
