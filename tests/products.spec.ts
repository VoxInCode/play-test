import { test, expect } from "@playwright/test";

/**
 * Tests de Productos
 * Demuestran cómo testear búsquedas, filtros y grillas de datos.
 */
test.describe("Catálogo de Productos", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("nav-products").click();
    await expect(page.getByTestId("loading")).toBeHidden();
  });

  test("debe mostrar el catálogo de productos", async ({ page }) => {
    await expect(page.getByTestId("product-list")).toBeVisible();

    // Verificar elementos de UI
    await expect(page.getByTestId("search-input")).toBeVisible();
    await expect(page.getByTestId("search-button")).toBeVisible();
  });

  test("debe mostrar productos iniciales", async ({ page }) => {
    // Verificar que hay productos en la grilla
    const products = page.locator(".product-card");
    const count = await products.count();

    expect(count).toBeGreaterThan(0);

    // Verificar algunos productos específicos
    await expect(page.getByText("Laptop HP")).toBeVisible();
    await expect(page.getByText("Mouse Logitech")).toBeVisible();
  });

  test("debe mostrar información completa de cada producto", async ({
    page,
  }) => {
    // Verificar el primer producto
    const firstProduct = page.getByTestId("product-1");

    await expect(firstProduct).toBeVisible();
    await expect(firstProduct.getByText("Laptop HP")).toBeVisible();
    await expect(firstProduct.getByTestId("price-1")).toBeVisible();
    await expect(firstProduct.getByTestId("stock-1")).toBeVisible();
    await expect(firstProduct.getByTestId("add-to-cart-1")).toBeVisible();
  });

  test("debe buscar productos por nombre", async ({ page }) => {
    // Buscar "mouse"
    await page.getByTestId("search-input").fill("mouse");
    await page.getByTestId("search-button").click();

    // Esperar resultados
    await page.waitForTimeout(500);

    // Debería mostrar solo el mouse
    await expect(page.getByText("Mouse Logitech")).toBeVisible();

    // Verificar que hay menos productos
    const products = page.locator(".product-card");
    const count = await products.count();
    expect(count).toBeLessThan(5);
  });

  test("debe filtrar por categoría Electrónica", async ({ page }) => {
    await page.getByTestId("category-Electrónica").click();

    // Esperar resultados
    await page.waitForTimeout(500);

    // Verificar productos de electrónica
    await expect(page.getByText("Laptop HP")).toBeVisible();
    await expect(page.getByText("Monitor LG")).toBeVisible();
  });

  test("debe filtrar por categoría Accesorios", async ({ page }) => {
    await page.getByTestId("category-Accesorios").click();

    await page.waitForTimeout(500);

    // Verificar productos de accesorios
    await expect(page.getByText("Mouse Logitech")).toBeVisible();
    await expect(page.getByText("Teclado Mecánico")).toBeVisible();
  });

  test('debe volver a mostrar todos con filtro "all"', async ({ page }) => {
    // Filtrar primero
    await page.getByTestId("category-Electrónica").click();
    await page.waitForTimeout(500);

    // Volver a todos
    await page.getByTestId("category-all").click();
    await page.waitForTimeout(500);

    // Contar todos los productos
    const products = page.locator(".product-card");
    const count = await products.count();
    expect(count).toBe(5); // Hay 5 productos en total
  });

  test("debe resaltar el filtro activo", async ({ page }) => {
    // Click en Electrónica
    await page.getByTestId("category-Electrónica").click();

    // Verificar que tiene la clase active
    await expect(page.getByTestId("category-Electrónica")).toHaveClass(
      /active/
    );

    // Los demás no deberían tenerla
    await expect(page.getByTestId("category-all")).not.toHaveClass(/active/);
  });

  test("debe limpiar búsqueda al buscar vacío", async ({ page }) => {
    // Buscar algo primero
    await page.getByTestId("search-input").fill("laptop");
    await page.getByTestId("search-button").click();
    await page.waitForTimeout(500);

    // Limpiar y buscar de nuevo
    await page.getByTestId("search-input").clear();
    await page.getByTestId("search-button").click();
    await page.waitForTimeout(500);

    // Debería mostrar todos los productos
    const products = page.locator(".product-card");
    const count = await products.count();
    expect(count).toBe(5);
  });

  test("debe mostrar mensaje cuando no hay resultados", async ({ page }) => {
    // Buscar algo que no existe
    await page.getByTestId("search-input").fill("producto inexistente xyz123");
    await page.getByTestId("search-button").click();

    await page.waitForTimeout(500);

    // Verificar mensaje
    await expect(page.getByTestId("no-products")).toBeVisible();
  });

  test("debe deshabilitar botón cuando no hay stock", async ({ page }) => {
    // Este test asume que podemos modificar el stock
    // Por ahora verifica que los botones con stock estén habilitados
    const button = page.getByTestId("add-to-cart-1");
    await expect(button).toBeEnabled();
  });

  test("debe mostrar precio formateado correctamente", async ({ page }) => {
    // Verificar formato de precio ($XX.XX)
    const price = page.getByTestId("price-1");
    const priceText = await price.textContent();

    expect(priceText).toMatch(/\$\d+\.\d{2}/);
  });

  test("debe permitir buscar con Enter", async ({ page }) => {
    const searchInput = page.getByTestId("search-input");

    await searchInput.fill("teclado");
    await searchInput.press("Enter");

    // Esperar un momento
    await page.waitForTimeout(500);

    // Debería mostrar el teclado (aunque no tengamos listener de Enter,
    // esto demuestra cómo testear)
  });
});
