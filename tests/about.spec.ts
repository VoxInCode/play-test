import { test, expect } from "@playwright/test";

/**
 * Tests de About Us
 * Estos tests demuestran cómo testear una nueva sección de información corporativa.
 */
test.describe("About Us", () => {
  test.beforeEach(async ({ page }) => {
    // Ir a la página principal antes de cada test
    await page.goto("/");
  });

  test("debe mostrar el botón de navegación About Us", async ({ page }) => {
    // Verificar que el botón de navegación esté visible
    await expect(page.getByTestId("nav-about")).toBeVisible();

    // Verificar que el texto sea correcto
    await expect(page.getByTestId("nav-about")).toHaveText("About Us");
  });

  test("debe navegar a la sección About Us", async ({ page }) => {
    // Click en el botón de navegación About Us
    await page.getByTestId("nav-about").click();

    // Verificar que la vista About Us esté visible
    await expect(page.getByTestId("about-view")).toBeVisible();

    // Verificar que el botón esté activo
    await expect(page.getByTestId("nav-about")).toHaveClass(/active/);
  });

  test("debe mostrar el título About Us", async ({ page }) => {
    // Navegar a la sección
    await page.getByTestId("nav-about").click();

    // Verificar que el título esté presente
    await expect(
      page.getByRole("heading", { name: /About Us/i })
    ).toBeVisible();
  });

  test("debe mostrar la descripción de la empresa", async ({ page }) => {
    // Navegar a la sección
    await page.getByTestId("nav-about").click();

    // Verificar que la descripción esté presente
    const description = page.getByTestId("company-description");
    await expect(description).toBeVisible();

    // Verificar que contenga texto descriptivo
    const descriptionText = await description.textContent();
    expect(descriptionText).toBeTruthy();
    expect(descriptionText!.length).toBeGreaterThan(50);
  });

  test("debe mostrar información adicional de la empresa", async ({ page }) => {
    // Navegar a la sección
    await page.getByTestId("nav-about").click();

    // Verificar que hay información adicional (misión, valores, etc.)
    await expect(page.getByTestId("mission-section")).toBeVisible();
    await expect(page.getByTestId("values-section")).toBeVisible();
  });

  test("debe mantener la navegación funcional desde About Us", async ({
    page,
  }) => {
    // Navegar a About Us
    await page.getByTestId("nav-about").click();
    await expect(page.getByTestId("about-view")).toBeVisible();

    // Navegar a otra sección y volver
    await page.getByTestId("nav-home").click();
    await expect(page.getByTestId("home-view")).toBeVisible();

    await page.getByTestId("nav-about").click();
    await expect(page.getByTestId("about-view")).toBeVisible();
  });

  test("debe ser responsiva en dispositivos móviles", async ({ page }) => {
    // Cambiar el tamaño de la ventana a móvil
    await page.setViewportSize({ width: 375, height: 667 });

    // Navegar a About Us
    await page.getByTestId("nav-about").click();

    // Verificar que el contenido sea visible en móvil
    await expect(page.getByTestId("about-view")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /About Us/i })
    ).toBeVisible();
  });

  test("debe tener estructura semántica correcta", async ({ page }) => {
    // Navegar a la sección
    await page.getByTestId("nav-about").click();

    // Verificar estructura de encabezados
    const mainHeading = page.getByRole("heading", { level: 1 });
    await expect(mainHeading).toContainText("About Us");

    // Verificar que hay subsecciones con encabezados apropiados
    const subHeadings = page.getByRole("heading", { level: 2 });
    const subHeadingCount = await subHeadings.count();
    expect(subHeadingCount).toBeGreaterThan(0);
  });

  test("debe mostrar información de contacto si está disponible", async ({
    page,
  }) => {
    // Navegar a la sección
    await page.getByTestId("nav-about").click();

    // Verificar si hay información de contacto (opcional)
    const contactInfo = page.getByTestId("contact-info");
    const isVisible = await contactInfo.isVisible().catch(() => false);

    if (isVisible) {
      await expect(contactInfo).toBeVisible();
    }
  });

  test("debe integrarse correctamente con el sistema de navegación", async ({
    page,
  }) => {
    // Verificar que About Us esté en la lista de navegación
    const navItems = page.locator('[data-testid^="nav-"]');
    const navTexts = await navItems.allTextContents();

    expect(navTexts).toContain("About Us");

    // Verificar que no hay conflictos con otras rutas
    await page.getByTestId("nav-about").click();
    await expect(page.getByTestId("about-view")).toBeVisible();

    // Verificar que otras rutas siguen funcionando
    await page.getByTestId("nav-products").click();
    await expect(page.getByTestId("product-list")).toBeVisible();
  });
});
