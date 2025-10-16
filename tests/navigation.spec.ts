import { test, expect } from "@playwright/test";

/**
 * Tests de Navegación Básica
 * Estos tests demuestran cómo navegar por la aplicación y verificar elementos.
 */
test.describe("Navegación", () => {
  test.beforeEach(async ({ page }) => {
    // Ir a la página principal antes de cada test
    await page.goto("/");
  });

  test("debe cargar la página principal", async ({ page }) => {
    // Verificar que el título sea correcto
    await expect(page).toHaveTitle(/Playwright Testing Example/);

    // Verificar que la navbar esté visible
    await expect(page.getByTestId("navbar")).toBeVisible();

    // Verificar que el footer esté visible
    await expect(page.getByTestId("footer")).toBeVisible();
  });

  test("debe mostrar la vista de inicio por defecto", async ({ page }) => {
    // Verificar que la vista home esté visible
    await expect(page.getByTestId("home-view")).toBeVisible();

    // Verificar que contenga el título esperado
    await expect(
      page.getByRole("heading", { name: /Proyecto de Ejemplo/i })
    ).toBeVisible();
  });

  test("debe navegar a la página de usuarios", async ({ page }) => {
    // Click en el botón de navegación de usuarios
    await page.getByTestId("nav-users").click();

    // Esperar a que aparezca la lista de usuarios
    await expect(page.getByTestId("user-list")).toBeVisible();

    // Verificar que el botón esté activo
    await expect(page.getByTestId("nav-users")).toHaveClass(/active/);
  });

  test("debe navegar a la página de productos", async ({ page }) => {
    await page.getByTestId("nav-products").click();
    await expect(page.getByTestId("product-list")).toBeVisible();
    await expect(page.getByTestId("nav-products")).toHaveClass(/active/);
  });

  test("debe navegar a todas las secciones del menú", async ({ page }) => {
    const sections = [
      { button: "nav-login", view: "login-form" },
      { button: "nav-user-form", view: "user-form" },
      { button: "nav-order-form", view: "order-form" },
      { button: "nav-home", view: "home-view" },
    ];

    for (const section of sections) {
      await page.getByTestId(section.button).click();
      await expect(page.getByTestId(section.view)).toBeVisible();
    }
  });

  test("debe mantener la navegación responsiva", async ({ page }) => {
    // Cambiar el tamaño de la ventana
    await page.setViewportSize({ width: 375, height: 667 });

    // Verificar que la navbar sigue visible
    await expect(page.getByTestId("navbar")).toBeVisible();

    // Navegar a una sección
    await page.getByTestId("nav-products").click();
    await expect(page.getByTestId("product-list")).toBeVisible();
  });
});
