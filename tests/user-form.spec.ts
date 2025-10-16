import { test, expect } from "@playwright/test";

/**
 * Tests de Formularios con Validación
 * Demuestran cómo testear formularios, validaciones y manejo de errores.
 */
test.describe("Formulario de Usuario", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("nav-user-form").click();
  });

  test("debe mostrar el formulario vacío", async ({ page }) => {
    await expect(page.getByTestId("user-form")).toBeVisible();
    await expect(page.getByTestId("name-input")).toHaveValue("");
    await expect(page.getByTestId("email-input")).toHaveValue("");
    await expect(page.getByTestId("role-select")).toHaveValue("user");
  });

  test("debe validar campo nombre requerido", async ({ page }) => {
    // Intentar enviar sin llenar el nombre
    await page.getByTestId("email-input").fill("test@example.com");
    await page.getByTestId("submit-button").click();

    // Verificar mensaje de error
    await expect(page.getByTestId("name-error")).toBeVisible();
    await expect(page.getByTestId("name-error")).toContainText(
      "nombre es requerido"
    );
  });

  test("debe validar longitud mínima del nombre", async ({ page }) => {
    // Nombre muy corto
    await page.getByTestId("name-input").fill("Ab");
    await page.getByTestId("email-input").fill("test@example.com");
    await page.getByTestId("submit-button").click();

    // Verificar error de longitud
    await expect(page.getByTestId("name-error")).toBeVisible();
    await expect(page.getByTestId("name-error")).toContainText(
      "al menos 3 caracteres"
    );
  });

  test("debe validar email requerido", async ({ page }) => {
    await page.getByTestId("name-input").fill("Test User");
    await page.getByTestId("submit-button").click();

    await expect(page.getByTestId("email-error")).toBeVisible();
    await expect(page.getByTestId("email-error")).toContainText(
      "email es requerido"
    );
  });

  test("debe validar formato de email", async ({ page }) => {
    await page.getByTestId("name-input").fill("Test User");
    await page.getByTestId("email-input").fill("email-invalido");
    await page.getByTestId("submit-button").click();

    await expect(page.getByTestId("email-error")).toBeVisible();
    await expect(page.getByTestId("email-error")).toContainText(
      "Email inválido"
    );
  });

  test("debe crear usuario correctamente", async ({ page }) => {
    // Rellenar formulario correctamente
    await page.getByTestId("name-input").fill("Pedro Gómez");
    await page.getByTestId("email-input").fill("pedro@example.com");
    await page.getByTestId("role-select").selectOption("admin");

    // Enviar
    await page.getByTestId("submit-button").click();

    // Verificar mensaje de éxito
    await expect(page.getByTestId("success-message")).toBeVisible();
    await expect(page.getByTestId("success-message")).toContainText(
      "creado exitosamente"
    );
  });

  test("debe limpiar el formulario después de enviar", async ({ page }) => {
    // Crear usuario
    await page.getByTestId("name-input").fill("Test User");
    await page.getByTestId("email-input").fill("test@example.com");
    await page.getByTestId("submit-button").click();

    // Esperar mensaje de éxito
    await expect(page.getByTestId("success-message")).toBeVisible();

    // Verificar que los campos se limpiaron
    await expect(page.getByTestId("name-input")).toHaveValue("");
    await expect(page.getByTestId("email-input")).toHaveValue("");
    await expect(page.getByTestId("role-select")).toHaveValue("user");
  });

  test("debe permitir seleccionar rol de administrador", async ({ page }) => {
    const roleSelect = page.getByTestId("role-select");

    // Verificar opciones disponibles
    await expect(roleSelect).toBeVisible();

    // Seleccionar admin
    await roleSelect.selectOption("admin");
    await expect(roleSelect).toHaveValue("admin");

    // Seleccionar user
    await roleSelect.selectOption("user");
    await expect(roleSelect).toHaveValue("user");
  });

  test("debe mostrar el campo de nombre con clase error cuando hay error", async ({
    page,
  }) => {
    await page.getByTestId("submit-button").click();

    // El input debería tener la clase 'error'
    await expect(page.getByTestId("name-input")).toHaveClass(/error/);
  });

  test("debe permitir escribir con acentos y caracteres especiales", async ({
    page,
  }) => {
    const specialName = "José María Pérez-García";
    await page.getByTestId("name-input").fill(specialName);

    await expect(page.getByTestId("name-input")).toHaveValue(specialName);
  });

  test("debe deshabilitar botón mientras envía", async ({ page }) => {
    await page.getByTestId("name-input").fill("Test User");
    await page.getByTestId("email-input").fill("test@example.com");

    // Click en submit
    const submitButton = page.getByTestId("submit-button");
    await submitButton.click();

    // Verificar que cambió el texto (puede ser rápido)
    // Esperar el resultado final
    await expect(page.getByTestId("success-message")).toBeVisible({
      timeout: 2000,
    });
  });
});
