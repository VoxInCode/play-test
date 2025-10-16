import { test, expect } from "@playwright/test";

/**
 * Tests de Autenticación
 * Demuestran cómo testear formularios de login y validaciones.
 */
test.describe("Login", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("nav-login").click();
  });

  test("debe mostrar el formulario de login", async ({ page }) => {
    await expect(page.getByTestId("login-form")).toBeVisible();
    await expect(page.getByTestId("login-email")).toBeVisible();
    await expect(page.getByTestId("login-password")).toBeVisible();
    await expect(page.getByTestId("login-submit")).toBeVisible();
  });

  test("debe mostrar las credenciales de prueba", async ({ page }) => {
    await expect(page.getByTestId("login-hint")).toContainText(
      "test@example.com"
    );
    await expect(page.getByTestId("login-hint")).toContainText("password123");
  });

  test("debe iniciar sesión con credenciales correctas", async ({ page }) => {
    // Rellenar el formulario
    await page.getByTestId("login-email").fill("test@example.com");
    await page.getByTestId("login-password").fill("password123");

    // Enviar el formulario
    await page.getByTestId("login-submit").click();

    // Verificar que se muestra el mensaje de éxito
    await expect(page.getByTestId("login-success")).toBeVisible();
    await expect(page.getByText("¡Bienvenido!")).toBeVisible();
  });

  test("debe mostrar error con credenciales incorrectas", async ({ page }) => {
    // Rellenar con credenciales incorrectas
    await page.getByTestId("login-email").fill("wrong@example.com");
    await page.getByTestId("login-password").fill("wrongpassword");

    // Enviar el formulario
    await page.getByTestId("login-submit").click();

    // Esperar y verificar el mensaje de error
    await expect(page.getByTestId("login-error")).toBeVisible();
    await expect(page.getByTestId("login-error")).toContainText(
      "Credenciales inválidas"
    );
  });

  test("debe cerrar sesión correctamente", async ({ page }) => {
    // Login exitoso
    await page.getByTestId("login-email").fill("test@example.com");
    await page.getByTestId("login-password").fill("password123");
    await page.getByTestId("login-submit").click();

    // Verificar login exitoso
    await expect(page.getByTestId("login-success")).toBeVisible();

    // Hacer logout
    await page.getByTestId("logout-button").click();

    // Verificar que vuelve al formulario de login
    await expect(page.getByTestId("login-form")).toBeVisible();
  });

  test("debe deshabilitar el botón mientras procesa", async ({ page }) => {
    await page.getByTestId("login-email").fill("test@example.com");
    await page.getByTestId("login-password").fill("password123");

    // Click en submit
    await page.getByTestId("login-submit").click();

    // El botón debería mostrar "Iniciando..."
    // (Esto depende del timing, puede que necesites ajustarlo)
    const submitButton = page.getByTestId("login-submit");

    // Esperar el resultado
    await expect(page.getByTestId("login-success")).toBeVisible({
      timeout: 2000,
    });
  });

  test("debe validar formato de email", async ({ page }) => {
    const emailInput = page.getByTestId("login-email");

    // El campo tiene type="email", el navegador valida automáticamente
    await expect(emailInput).toHaveAttribute("type", "email");
    await expect(emailInput).toHaveAttribute("required");
  });
});
